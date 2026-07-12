'use client'

import { useEffect, useState } from 'react'

interface Business {
  id: string
  name: string
  category: string
  city: string
  coverUrl: string | null
  status: {
    statusType: string | null
    statusMessage: string | null
    isLive: boolean
    lastUpdated: string
  }
  upcomingEvents: Array<{
    id: string
    title: string
    eventDate: string
    price: number
  }>
}

export default function Home() {
  const [feed, setFeed] = useState<Business[]>([])
  const [loading, setLoading] = useState(true)
  const [liveCount, setLiveCount] = useState(0)

  useEffect(() => {
    fetchFeed()
    const interval = setInterval(fetchFeed, 30000)
    return () => clearInterval(interval)
  }, [])

  const fetchFeed = async () => {
    try {
      const res = await fetch('/api/feed')
      const data = await res.json()
      setFeed(data.feed || [])
      setLiveCount(data.feed?.filter((b: Business) => b.status.isLive).length || 0)
      setLoading(false)
    } catch (error) {
      console.error(error)
      setLoading(false)
    }
  }

  const getStatusEmoji = (type: string | null) => {
    const map: Record<string, string> = {
      happy_hour: '🍺', live_band: '🎸', dj_started: '🎧',
      nyama_choma_ready: '🍖', samaki_ready: '🐟', buffet_ready: '🍽️',
      football_live: '⚽', karaoke: '🎤', ladies_night: '👩',
      full: '🏠', almost_full: '⚠️'
    }
    return map[type || ''] || '📍'
  }

  const getStatusClass = (type: string | null) => {
    return type ? `text-status-${type}` : 'text-gray-500'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 text-sm mt-4">Loading venues...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <div className="container-custom py-8 md:py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
              Live Now
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {liveCount} venue{liveCount !== 1 ? 's' : ''} currently active
            </p>
          </div>
          <button
            onClick={fetchFeed}
            className="text-sm text-gray-500 hover:text-white transition-colors"
          >
            Refresh
          </button>
        </div>

        {/* Feed Grid */}
        {feed.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-4xl mb-4 opacity-30">🔴</div>
            <h3 className="text-lg text-white font-medium mb-2">No venues live</h3>
            <p className="text-gray-500 text-sm">Check back later or list your venue</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {feed.map((business, index) => (
              <div
                key={business.id}
                className="card bg-[#121212] rounded-xl overflow-hidden animate-fade"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Cover */}
                <div className="relative h-40 bg-gradient-to-br from-gray-800/50 to-gray-900/50">
                  {business.coverUrl ? (
                    <img src={business.coverUrl} alt={business.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex items-center justify-center h-full text-4xl opacity-20">🏢</div>
                  )}
                  
                  {/* Status Badge */}
                  {business.status.isLive && (
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 bg-black/70 backdrop-blur-sm rounded-full border border-white/10">
                      <span className="status-dot live"></span>
                      <span className="text-[10px] font-medium text-white tracking-wider">LIVE</span>
                    </div>
                  )}
                  
                  {/* Status Type */}
                  {business.status.isLive && business.status.statusType && (
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 bg-black/70 backdrop-blur-sm rounded-full border border-white/10">
                      <span className="text-sm">{getStatusEmoji(business.status.statusType)}</span>
                      <span className={`text-[10px] font-medium ${getStatusClass(business.status.statusType)}`}>
                        {business.status.statusType.replace('_', ' ')}
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="text-base font-medium text-white">{business.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                    <span>{business.category}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                    <span>{business.city}</span>
                  </div>

                  {/* Status Message */}
                  {business.status.isLive && business.status.statusMessage && (
                    <p className="text-sm text-gray-400 mt-2 line-clamp-1">
                      {business.status.statusMessage}
                    </p>
                  )}

                  {/* Events */}
                  {business.upcomingEvents.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-white/5">
                      <p className="text-[10px] font-medium text-gray-500 tracking-wider uppercase">
                        Upcoming
                      </p>
                      {business.upcomingEvents.slice(0, 1).map((event) => (
                        <div key={event.id} className="flex items-center justify-between text-sm mt-1">
                          <span className="text-gray-300">{event.title}</span>
                          <span className="text-xs text-gray-500">
                            {event.price > 0 ? `${event.price.toLocaleString()} TZS` : 'Free'}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Timestamp */}
                  <div className="mt-3 text-[10px] text-gray-600">
                    Updated {new Date(business.status.lastUpdated).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
