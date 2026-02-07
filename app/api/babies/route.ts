import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma, dbUtils } from '@/lib/prisma'
import { z } from 'zod'

// 验证模式
const createBabySchema = z.object({
  name: z.string().min(1).max(50),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']),
  birthDate: z.string().datetime(),
  birthWeight: z.number().min(0).max(10000).optional(),
  birthHeight: z.number().min(0).max(200).optional(),
  avatar: z.string().url().optional(),
  notes: z.string().max(1000).optional(),
})

const updateBabySchema = createBabySchema.partial()

// GET /api/babies - 获取用户的所有宝宝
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
    const search = searchParams.get('search') || ''
    const includeRecords = searchParams.get('includeRecords') === 'true'

    // 构建查询条件
    const where = {
      userId: session.user.id,
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { notes: { contains: search, mode: 'insensitive' } },
        ],
      }),
    }

    // 分页查询
    const result = await dbUtils.paginate(
      prisma.baby,
      page,
      limit,
      where,
      { createdAt: 'desc' },
      {
        growthRecords: includeRecords ? {
          orderBy: { recordedAt: 'desc' },
          take: 10,
        } : false,
        healthRecords: includeRecords ? {
          orderBy: { recordedAt: 'desc' },
          take: 5,
        } : false,
        familyMembers: includeRecords ? {
          include: { user: true },
        } : false,
      }
    )

    return NextResponse.json(result)
  } catch (error) {
    console.error('获取宝宝列表失败:', error)
    return NextResponse.json(
      { error: '获取宝宝列表失败' },
      { status: 500 }
    )
  }
}

// POST /api/babies - 创建新宝宝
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
    const validatedData = createBabySchema.parse(body)
    
    // 创建宝宝记录
    const baby = await prisma.baby.create({
      data: {
        ...validatedData,
        userId: session.user.id,
        birthDate: new Date(validatedData.birthDate),
      },
      include: {
        growthRecords: true,
        healthRecords: true,
      },
    })

    // 自动将当前用户添加为家庭成员
    await prisma.familyMember.create({
      data: {
        babyId: baby.id,
        userId: session.user.id,
        relationship: 'PARENT',
        isPrimary: true,
        canEdit: true,
        canView: true,
      },
    })

    return NextResponse.json(
      { 
        message: '宝宝创建成功',
        data: baby 
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('创建宝宝失败:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: '数据验证失败', details: error.errors },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { error: '创建宝宝失败' },
      { status: 500 }
    )
  }
}

// PUT /api/babies - 批量更新宝宝信息
export async function PUT(request: NextRequest) {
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
    const updateSchema = z.object({
      babies: z.array(z.object({
        id: z.string().uuid(),
        data: updateBabySchema,
      })),
    })
    
    const validatedData = updateSchema.parse(body)
    
    // 检查用户是否有权限更新这些宝宝
    const babyIds = validatedData.babies.map(b => b.id)
    const userBabies = await prisma.baby.findMany({
      where: {
        id: { in: babyIds },
        userId: session.user.id,
      },
      select: { id: true },
    })
    
    const userBabyIds = userBabies.map(b => b.id)
    const unauthorizedBabies = babyIds.filter(id => !userBabyIds.includes(id))
    
    if (unauthorizedBabies.length > 0) {
      return NextResponse.json(
        { error: '没有权限更新部分宝宝', unauthorizedBabies },
        { status: 403 }
      )
    }
    
    // 批量更新
    const updates = validatedData.babies.map(({ id, data }) =>
      prisma.baby.update({
        where: { id },
        data: {
          ...data,
          ...(data.birthDate && { birthDate: new Date(data.birthDate) }),
        },
      })
    )
    
    const results = await Promise.all(updates)
    
    return NextResponse.json({
      message: '批量更新成功',
      data: results,
      count: results.length,
    })
  } catch (error) {
    console.error('批量更新宝宝失败:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: '数据验证失败', details: error.errors },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { error: '批量更新失败' },
      { status: 500 }
    )
  }
}

// DELETE /api/babies - 批量删除宝宝
export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: '未授权访问' },
        { status: 401 }
      )
    }

    const searchParams = request.nextUrl.searchParams
    const babyIds = searchParams.get('ids')?.split(',') || []
    
    if (babyIds.length === 0) {
      return NextResponse.json(
        { error: '请提供要删除的宝宝ID' },
        { status: 400 }
      )
    }
    
    // 检查用户是否有权限删除这些宝宝
    const userBabies = await prisma.baby.findMany({
      where: {
        id: { in: babyIds },
        userId: session.user.id,
      },
      select: { id: true },
    })
    
    const userBabyIds = userBabies.map(b => b.id)
    const unauthorizedBabies = babyIds.filter(id => !userBabyIds.includes(id))
    
    if (unauthorizedBabies.length > 0) {
      return NextResponse.json(
        { error: '没有权限删除部分宝宝', unauthorizedBabies },
        { status: 403 }
      )
    }
    
    // 使用事务确保数据一致性
    const result = await prisma.$transaction(async (tx) => {
      // 先删除相关记录
      await tx.familyMember.deleteMany({
        where: { babyId: { in: userBabyIds } },
      })
      
      await tx.growthRecord.deleteMany({
        where: { babyId: { in: userBabyIds } },
      })
      
      await tx.healthRecord.deleteMany({
        where: { babyId: { in: userBabyIds } },
      })
      
      // 最后删除宝宝
      const deletedBabies = await tx.baby.deleteMany({
        where: { id: { in: userBabyIds } },
      })
      
      return deletedBabies
    })
    
    return NextResponse.json({
      message: '删除成功',
      count: result.count,
      deletedIds: userBabyIds,
    })
  } catch (error) {
    console.error('删除宝宝失败:', error)
    return NextResponse.json(
      { error: '删除宝宝失败' },
      { status: 500 }
    )
  }
}