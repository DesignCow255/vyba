import { NextResponse } from 'next/server'
import { PrismaClient } from '../../../../generated/prisma'

const prisma = new PrismaClient()

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const liveStatus = await prisma.liveStatus.findUnique({
      where: { businessId: params.id }
    })
    
    if (!liveStatus) {
      return NextResponse.json({ 
        isLive: false, 
        statusMessage: 'No status set',
        businessId: params.id 
      })
    }
    
    return NextResponse.json(liveStatus)
  } catch (error) {
    console.error('GET status error:', error)
    return NextResponse.json({ error: 'Failed to fetch live status' }, { status: 500 })
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { statusType, statusMessage, isLive } = body

    const validStatusTypes = [
      'nyama_choma_ready', 'samaki_ready', 'buffet_ready',
      'happy_hour', 'live_band', 'dj_started', 'football_live',
      'karaoke', 'ladies_night', 'full', 'almost_full'
    ]
    
    if (statusType && !validStatusTypes.includes(statusType)) {
      return NextResponse.json({ error: 'Invalid status type' }, { status: 400 })
    }

    const liveStatus = await prisma.liveStatus.upsert({
      where: { businessId: params.id },
      update: {
        statusType: statusType || undefined,
        statusMessage: statusMessage || undefined,
        isLive: isLive !== undefined ? isLive : undefined,
        lastUpdated: new Date()
      },
      create: {
        businessId: params.id,
        statusType: statusType || null,
        statusMessage: statusMessage || 'Not currently live',
        isLive: isLive || false
      }
    })

    const business = await prisma.business.findUnique({
      where: { id: params.id },
      include: { liveStatus: true }
    })

    return NextResponse.json({
      message: 'Live status updated successfully',
      business
    })
  } catch (error) {
    console.error('PATCH status error:', error)
    return NextResponse.json({ error: 'Failed to update live status' }, { status: 500 })
  }
}
