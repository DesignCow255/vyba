import { NextResponse } from 'next/server'
import { PrismaClient } from '../../generated/prisma'

const prisma = new PrismaClient()

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const businessId = searchParams.get('businessId')
    const limit = parseInt(searchParams.get('limit') || '20')

    const where: any = {
      eventDate: { gte: new Date() }
    }
    if (businessId) where.businessId = businessId

    const events = await prisma.event.findMany({
      where,
      include: {
        business: {
          include: { liveStatus: true }
        }
      },
      orderBy: { eventDate: 'asc' },
      take: limit
    })

    return NextResponse.json(events)
  } catch (error) {
    console.error('GET /api/events error:', error)
    return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { businessId, title, description, eventDate, price, capacity, isFeatured } = body

    if (!businessId || !title || !eventDate) {
      return NextResponse.json({ 
        error: 'businessId, title, and eventDate are required' 
      }, { status: 400 })
    }

    const event = await prisma.event.create({
      data: {
        businessId,
        title,
        description: description || '',
        eventDate: new Date(eventDate),
        price: price || 0,
        capacity: capacity || null,
        isFeatured: isFeatured || false
      },
      include: {
        business: {
          include: { liveStatus: true }
        }
      }
    })

    return NextResponse.json(event, { status: 201 })
  } catch (error) {
    console.error('POST /api/events error:', error)
    return NextResponse.json({ error: 'Failed to create event' }, { status: 500 })
  }
}
