import { NextResponse } from 'next/server'
import { PrismaClient } from '../../../../../generated/prisma'

const prisma = new PrismaClient()

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const business = await prisma.business.findUnique({
      where: { id: params.id },
      include: { liveStatus: true }
    })

    if (!business) {
      return NextResponse.json({ error: 'Business not found' }, { status: 404 })
    }

    const history = business.liveStatus ? [{
      statusType: business.liveStatus.statusType,
      statusMessage: business.liveStatus.statusMessage,
      isLive: business.liveStatus.isLive,
      timestamp: business.liveStatus.lastUpdated
    }] : []

    return NextResponse.json({
      businessId: params.id,
      currentStatus: business.liveStatus,
      history
    })
  } catch (error) {
    console.error('GET history error:', error)
    return NextResponse.json({ error: 'Failed to fetch status history' }, { status: 500 })
  }
}
