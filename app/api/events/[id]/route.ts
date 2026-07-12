import { NextResponse } from 'next/server'
import { PrismaClient } from '../../../generated/prisma'

const prisma = new PrismaClient()

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const event = await prisma.event.findUnique({
      where: { id: params.id },
      include: {
        business: {
          include: { liveStatus: true }
        },
        bookings: {
          where: { status: { not: 'cancelled' } }
        }
      }
    })

    if (!event) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 })
    }

    const availableCapacity = event.capacity 
      ? event.capacity - event.bookings.length 
      : null

    return NextResponse.json({
      ...event,
      availableCapacity
    })
  } catch (error) {
    console.error('GET /api/events/[id] error:', error)
    return NextResponse.json({ error: 'Failed to fetch event' }, { status: 500 })
  }
}
