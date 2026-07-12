import { NextResponse } from 'next/server'
import { PrismaClient } from '../../generated/prisma'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const businesses = await prisma.business.findMany({
      include: {
        liveStatus: true,
        events: {
          where: { eventDate: { gte: new Date() } },
          take: 3,
          orderBy: { eventDate: 'asc' }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(businesses)
  } catch (error) {
    console.error('GET /api/businesses error:', error)
    return NextResponse.json({ error: 'Failed to fetch businesses' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, category, email, phone, city } = body
    
    if (!name || !category) {
      return NextResponse.json({ error: 'Name and category are required' }, { status: 400 })
    }

    const business = await prisma.business.create({
      data: {
        name,
        category,
        email: email || null,
        phone: phone || null,
        city: city || 'Dar es Salaam',
        subscriptionTier: 'free',
        liveStatus: {
          create: {
            isLive: false,
            statusMessage: 'Not currently live'
          }
        }
      },
      include: { liveStatus: true }
    })
    
    return NextResponse.json(business, { status: 201 })
  } catch (error) {
    console.error('POST /api/businesses error:', error)
    return NextResponse.json({ error: 'Failed to create business' }, { status: 500 })
  }
}
