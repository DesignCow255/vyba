import { NextResponse } from 'next/server'
import { PrismaClient } from '../../generated/prisma'

const prisma = new PrismaClient()

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const city = searchParams.get('city') || 'Dar es Salaam'
    const limit = parseInt(searchParams.get('limit') || '50')

    const businesses = await prisma.business.findMany({
      where: {
        city: city,
        isApproved: true,
        liveStatus: {
          isLive: true
        }
      },
      include: {
        liveStatus: true,
        events: {
          where: {
            eventDate: { gte: new Date() }
          },
          take: 3,
          orderBy: { eventDate: 'asc' }
        }
      },
      orderBy: [
        { liveStatus: { lastUpdated: 'desc' } }
      ],
      take: limit
    })

    const feed = businesses.map(business => ({
      id: business.id,
      name: business.name,
      category: business.category,
      city: business.city,
      logoUrl: business.logoUrl,
      coverUrl: business.coverUrl,
      status: business.liveStatus,
      upcomingEvents: business.events,
      distance: null
    }))

    return NextResponse.json({
      feed,
      total: feed.length,
      lastUpdated: new Date().toISOString()
    })
  } catch (error) {
    console.error('GET /api/feed error:', error)
    return NextResponse.json({ error: 'Failed to fetch feed' }, { status: 500 })
  }
}
