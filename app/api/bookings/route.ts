import { NextResponse } from 'next/server'
import { PrismaClient } from '../../generated/prisma'

const prisma = new PrismaClient()

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, eventId, businessId, eventDate, guests, status } = body

    if (!userId || !eventDate) {
      return NextResponse.json({ 
        error: 'userId and eventDate are required' 
      }, { status: 400 })
    }

    const user = await prisma.user.findUnique({
      where: { id: userId }
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    let finalBusinessId = businessId
    if (!finalBusinessId && eventId) {
      const event = await prisma.event.findUnique({
        where: { id: eventId },
        select: { businessId: true }
      })
      if (event) {
        finalBusinessId = event.businessId
      }
    }

    if (!finalBusinessId) {
      return NextResponse.json({ 
        error: 'Business ID is required' 
      }, { status: 400 })
    }

    const booking = await prisma.booking.create({
      data: {
        userId,
        eventId: eventId || null,
        businessId: finalBusinessId,
        eventDate: new Date(eventDate),
        guests: guests || 1,
        status: status || 'pending',
        paymentStatus: 'pending'
      },
      include: {
        user: true,
        event: true,
        business: true
      }
    })

    return NextResponse.json(booking, { status: 201 })
  } catch (error) {
    console.error('POST /api/bookings error:', error)
    return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 })
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const businessId = searchParams.get('businessId')
    const status = searchParams.get('status')

    let where: any = {}
    if (userId) where.userId = userId
    if (businessId) where.businessId = businessId
    if (status) where.status = status

    const bookings = await prisma.booking.findMany({
      where,
      include: {
        user: true,
        event: true,
        business: true
      },
      orderBy: { bookingDate: 'desc' }
    })

    return NextResponse.json(bookings)
  } catch (error) {
    console.error('GET /api/bookings error:', error)
    return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 })
  }
}
