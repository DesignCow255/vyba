import { NextResponse } from 'next/server'
import { PrismaClient } from '../../../generated/prisma'

const prisma = new PrismaClient()

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const business = await prisma.business.findUnique({
      where: { id: params.id },
      include: {
        liveStatus: true,
        events: {
          where: { eventDate: { gte: new Date() } },
          orderBy: { eventDate: 'asc' }
        }
      }
    })
    
    if (!business) {
      return NextResponse.json({ error: 'Business not found' }, { status: 404 })
    }
    
    return NextResponse.json(business)
  } catch (error) {
    console.error('GET /api/businesses/[id] error:', error)
    return NextResponse.json({ error: 'Failed to fetch business' }, { status: 500 })
  }
}
