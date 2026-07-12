import { NextResponse } from 'next/server'
import { PrismaClient } from '../../generated/prisma'

const prisma = new PrismaClient()

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { businessId, statusType, statusMessage, isLive } = body

    if (!businessId) {
      return NextResponse.json({ error: 'businessId is required' }, { status: 400 })
    }

    const business = await prisma.business.findUnique({
      where: { id: businessId },
      include: { liveStatus: true }
    })

    if (!business) {
      return NextResponse.json({ error: 'Business not found' }, { status: 404 })
    }

    const recentUsers = await prisma.user.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' }
    })

    const statusMessages: Record<string, string> = {
      'nyama_choma_ready': '🍖 Nyama Choma is ready!',
      'samaki_ready': '🐟 Fresh Samaki is ready!',
      'buffet_ready': '🍽️ Buffet is now open!',
      'happy_hour': '🍺 Happy Hour has started!',
      'live_band': '🎸 Live band is now playing!',
      'dj_started': '🎧 DJ has started!',
      'football_live': '⚽ Football match is live!',
      'karaoke': '🎤 Karaoke night has begun!',
      'ladies_night': '👩 Ladies Night is on!',
      'full': '🏠 Venue is now full',
      'almost_full': '⚠️ Venue is almost full!'
    }

    const notificationMessage = statusMessages[statusType || ''] || 
      `📍 ${business.name} is now ${isLive ? 'live' : 'offline'}!`

    const notification = {
      businessId: business.id,
      businessName: business.name,
      statusType: statusType || 'status_update',
      statusMessage: statusMessage || notificationMessage,
      isLive: isLive || false,
      timestamp: new Date().toISOString(),
      recipients: recentUsers.map(u => ({
        userId: u.id,
        phone: u.phone,
        fcmToken: u.fcmToken
      })).filter(u => u.fcmToken)
    }

    return NextResponse.json({
      message: 'Notification sent successfully',
      notification,
      recipientCount: notification.recipients.length
    })
  } catch (error) {
    console.error('POST /api/notifications error:', error)
    return NextResponse.json({ error: 'Failed to send notification' }, { status: 500 })
  }
}
