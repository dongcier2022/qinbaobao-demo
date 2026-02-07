import { PrismaClient } from '@prisma/client'

// 防止开发环境中的热重载导致过多连接
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}

// 数据库连接状态检查
export async function checkDatabaseConnection(): Promise<{
  connected: boolean
  error?: string
}> {
  try {
    await prisma.$queryRaw`SELECT 1`
    return { connected: true }
  } catch (error) {
    return { 
      connected: false, 
      error: error instanceof Error ? error.message : 'Unknown database error' 
    }
  }
}

// 数据库健康检查
export async function getDatabaseHealth() {
  try {
    const startTime = Date.now()
    await prisma.$queryRaw`SELECT 1`
    const queryTime = Date.now() - startTime
    
    // 获取数据库统计信息
    const [userCount, babyCount, recordCount] = await Promise.all([
      prisma.user.count(),
      prisma.baby.count(),
      prisma.healthRecord.count(),
    ])
    
    return {
      status: 'healthy',
      queryTime,
      statistics: {
        users: userCount,
        babies: babyCount,
        healthRecords: recordCount,
      },
      timestamp: new Date().toISOString(),
    }
  } catch (error) {
    return {
      status: 'unhealthy',
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString(),
    }
  }
}

// 数据库工具函数
export const dbUtils = {
  // 分页查询
  async paginate<T>(
    model: any,
    page: number = 1,
    limit: number = 20,
    where?: any,
    orderBy?: any,
    include?: any
  ) {
    const skip = (page - 1) * limit
    const take = limit
    
    const [data, total] = await Promise.all([
      model.findMany({
        skip,
        take,
        where,
        orderBy,
        include,
      }),
      model.count({ where }),
    ])
    
    const totalPages = Math.ceil(total / limit)
    
    return {
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    }
  },
  
  // 批量操作
  async batchCreate<T>(model: any, data: T[]) {
    return await model.createMany({
      data,
      skipDuplicates: true,
    })
  },
  
  // 软删除
  async softDelete(model: any, id: string) {
    return await model.update({
      where: { id },
      data: { 
        deletedAt: new Date(),
        isActive: false,
      },
    })
  },
  
  // 恢复删除
  async restore(model: any, id: string) {
    return await model.update({
      where: { id },
      data: { 
        deletedAt: null,
        isActive: true,
      },
    })
  },
  
  // 搜索功能
  async search(model: any, searchTerm: string, searchFields: string[]) {
    const searchConditions = searchFields.map(field => ({
      [field]: {
        contains: searchTerm,
        mode: 'insensitive' as const,
      },
    }))
    
    return await model.findMany({
      where: {
        OR: searchConditions,
      },
      take: 50,
    })
  },
}

// 数据库事务包装器
export async function transaction<T>(
  callback: (tx: PrismaClient) => Promise<T>
): Promise<T> {
  return await prisma.$transaction(callback)
}

// 数据库清理函数（用于测试）
export async function cleanupTestData() {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Cleanup not allowed in production')
  }
  
  const tables = [
    'healthRecord',
    'vaccinationRecord',
    'milestone',
    'feedingRecord',
    'sleepRecord',
    'growthRecord',
    'medicalRecord',
    'familyMember',
    'baby',
    'user',
  ]
  
  for (const table of tables) {
    try {
      await (prisma as any)[table].deleteMany({})
    } catch (error) {
      console.warn(`Failed to cleanup ${table}:`, error)
    }
  }
}

// 数据库初始化函数
export async function initializeDatabase() {
  try {
    // 检查数据库连接
    const connection = await checkDatabaseConnection()
    if (!connection.connected) {
      throw new Error(`Database connection failed: ${connection.error}`)
    }
    
    // 创建必要的扩展
    await prisma.$executeRaw`
      CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
      CREATE EXTENSION IF NOT EXISTS "pg_trgm";
    `
    
    // 创建索引（如果不存在）
    await prisma.$executeRaw`
      CREATE INDEX IF NOT EXISTS idx_user_email ON "User"(email);
      CREATE INDEX IF NOT EXISTS idx_baby_user_id ON "Baby"("userId");
      CREATE INDEX IF NOT EXISTS idx_health_record_baby_id ON "HealthRecord"("babyId");
      CREATE INDEX IF NOT EXISTS idx_vaccination_due_date ON "VaccinationRecord"("dueDate");
    `
    
    console.log('Database initialized successfully')
    return { success: true }
  } catch (error) {
    console.error('Database initialization failed:', error)
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    }
  }
}

// 导出Prisma类型
export type { Prisma } from '@prisma/client'