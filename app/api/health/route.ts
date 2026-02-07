import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma, dbUtils } from '@/lib/prisma'
import { z } from 'zod'

// 验证模式
const createHealthRecordSchema = z.object({
  babyId: z.string().uuid(),
  type: z.enum([
    'VACCINATION',
    'CHECKUP',
    'ILLNESS',
    'MEDICATION',
    'ALLERGY',
    'DEVELOPMENT',
    'OTHER',
  ]),
  title: z.string().min(1).max(100),
  description: z.string().max(1000).optional(),
  recordedAt: z.string().datetime(),
  location: z.string().max(200).optional(),
  doctor: z.string().max(100).optional(),
  notes: z.string().max(2000).optional(),
  attachments: z.array(z.string().url()).optional(),
  isCompleted: z.boolean().default(false),
  nextFollowUp: z.string().datetime().optional(),
})

const updateHealthRecordSchema = createHealthRecordSchema.partial()

// GET /api/health - 获取健康记录
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: '未授权访问' },
        { status: 401 }
      )
    }

    // 解析查询参数
    const searchParams = request.nextUrl.searchParams
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const babyId = searchParams.get('babyId')
    const type = searchParams.get('type')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    const isCompleted = searchParams.get('isCompleted')
    const includeBaby = searchParams.get('includeBaby') === 'true'

    // 构建查询条件
    const where: any = {
      baby: {
        userId: session.user.id,
      },
    }

    if (babyId) {
      where.babyId = babyId
    }

    if (type) {
      where.type = type
    }

    if (startDate || endDate) {
      where.recordedAt = {}
      if (startDate) {
        where.recordedAt.gte = new Date(startDate)
      }
      if (endDate) {
        where.recordedAt.lte = new Date(endDate)
      }
    }

    if (isCompleted !== null) {
      where.isCompleted = isCompleted === 'true'
    }

    // 分页查询
    const result = await dbUtils.paginate(
      prisma.healthRecord,
      page,
      limit,
      where,
      { recordedAt: 'desc' },
      {
        baby: includeBaby,
      }
    )

    // 添加统计信息
    const stats = await prisma.healthRecord.groupBy({
      by: ['type'],
      where: {
        baby: {
          userId: session.user.id,
        },
        ...(babyId && { babyId }),
      },
      _count: true,
    })

    return NextResponse.json({
      ...result,
      stats,
    })
  } catch (error) {
    console.error('获取健康记录失败:', error)
    return NextResponse.json(
      { error: '获取健康记录失败' },
      { status: 500 }
    )
  }
}

// POST /api/health - 创建健康记录
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: '未授权访问' },
        { status: 401 }
      )
    }

    const body = await request.json()
    
    // 验证输入数据
    const validatedData = createHealthRecordSchema.parse(body)
    
    // 检查用户是否有权限为这个宝宝创建记录
    const baby = await prisma.baby.findFirst({
      where: {
        id: validatedData.babyId,
        userId: session.user.id,
      },
    })
    
    if (!baby) {
      return NextResponse.json(
        { error: '宝宝不存在或没有权限' },
        { status: 403 }
      )
    }
    
    // 创建健康记录
    const healthRecord = await prisma.healthRecord.create({
      data: {
        ...validatedData,
        recordedAt: new Date(validatedData.recordedAt),
        ...(validatedData.nextFollowUp && {
          nextFollowUp: new Date(validatedData.nextFollowUp),
        }),
      },
      include: {
        baby: true,
      },
    })

    // 如果是疫苗接种类型，创建疫苗接种记录
    if (validatedData.type === 'VACCINATION') {
      await prisma.vaccinationRecord.create({
        data: {
          babyId: validatedData.babyId,
          vaccineName: validatedData.title,
          doseNumber: 1, // 可以从描述中解析
          administeredAt: new Date(validatedData.recordedAt),
          location: validatedData.location,
          doctor: validatedData.doctor,
          notes: validatedData.notes,
          nextDoseDate: validatedData.nextFollowUp 
            ? new Date(validatedData.nextFollowUp)
            : null,
        },
      })
    }

    return NextResponse.json(
      { 
        message: '健康记录创建成功',
        data: healthRecord 
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('创建健康记录失败:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: '数据验证失败', details: error.errors },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { error: '创建健康记录失败' },
      { status: 500 }
    )
  }
}

// 获取待办健康事项
export async function GET_TODO(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: '未授权访问' },
        { status: 401 }
      )
    }

    const searchParams = request.nextUrl.searchParams
    const limit = parseInt(searchParams.get('limit') || '10')
    const daysAhead = parseInt(searchParams.get('daysAhead') || '30')

    const now = new Date()
    const futureDate = new Date()
    futureDate.setDate(now.getDate() + daysAhead)

    // 获取待办健康事项
    const todoItems = await prisma.healthRecord.findMany({
      where: {
        baby: {
          userId: session.user.id,
        },
        OR: [
          { isCompleted: false },
          {
            nextFollowUp: {
              not: null,
              lte: futureDate,
              gte: now,
            },
          },
        ],
      },
      include: {
        baby: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
      },
      orderBy: [
        { isCompleted: 'asc' },
        { nextFollowUp: 'asc' },
        { recordedAt: 'desc' },
      ],
      take: limit,
    })

    // 获取疫苗接种提醒
    const vaccinationReminders = await prisma.vaccinationRecord.findMany({
      where: {
        baby: {
          userId: session.user.id,
        },
        nextDoseDate: {
          not: null,
          lte: futureDate,
          gte: now,
        },
      },
      include: {
        baby: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
      },
      orderBy: {
        nextDoseDate: 'asc',
      },
      take: limit,
    })

    return NextResponse.json({
      healthTodos: todoItems,
      vaccinationReminders,
      count: todoItems.length + vaccinationReminders.length,
    })
  } catch (error) {
    console.error('获取待办事项失败:', error)
    return NextResponse.json(
      { error: '获取待办事项失败' },
      { status: 500 }
    )
  }
}

// 获取健康统计
export async function GET_STATS(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: '未授权访问' },
        { status: 401 }
      )
    }

    const searchParams = request.nextUrl.searchParams
    const babyId = searchParams.get('babyId')
    const months = parseInt(searchParams.get('months') || '12')

    const startDate = new Date()
    startDate.setMonth(startDate.getMonth() - months)

    const where: any = {
      baby: {
        userId: session.user.id,
      },
      recordedAt: {
        gte: startDate,
      },
    }

    if (babyId) {
      where.babyId = babyId
    }

    // 月度统计
    const monthlyStats = await prisma.$queryRaw`
      SELECT 
        DATE_TRUNC('month', "recordedAt") as month,
        COUNT(*) as total,
        SUM(CASE WHEN "type" = 'VACCINATION' THEN 1 ELSE 0 END) as vaccinations,
        SUM(CASE WHEN "type" = 'CHECKUP' THEN 1 ELSE 0 END) as checkups,
        SUM(CASE WHEN "type" = 'ILLNESS' THEN 1 ELSE 0 END) as illnesses
      FROM "HealthRecord"
      WHERE "babyId" IN (
        SELECT id FROM "Baby" WHERE "userId" = ${session.user.id}
        ${babyId ? `AND id = ${babyId}` : ''}
      )
      AND "recordedAt" >= ${startDate}
      GROUP BY DATE_TRUNC('month', "recordedAt")
      ORDER BY month DESC
    `

    // 类型分布
    const typeDistribution = await prisma.healthRecord.groupBy({
      by: ['type'],
      where,
      _count: true,
    })

    // 完成率
    const completionStats = await prisma.healthRecord.groupBy({
      by: ['isCompleted'],
      where,
      _count: true,
    })

    // 医生统计
    const doctorStats = await prisma.healthRecord.groupBy({
      by: ['doctor'],
      where: {
        ...where,
        doctor: { not: null },
      },
      _count: true,
      orderBy: {
        _count: {
          doctor: 'desc',
        },
      },
      take: 10,
    })

    return NextResponse.json({
      monthlyStats,
      typeDistribution,
      completionStats,
      doctorStats,
      period: {
        startDate,
        endDate: new Date(),
        months,
      },
    })
  } catch (error) {
    console.error('获取健康统计失败:', error)
    return NextResponse.json(
      { error: '获取健康统计失败' },
      { status: 500 }
    )
  }
}