'use client'

import { useState, useEffect } from 'react'

interface Event {
  id: string
  title: string
  description: string
  eventDate: string
  price: number
  capacity: number
  business: {
    name: string
    category: string
    liveStatus: { isLive: boolean }
  }
}

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const res = await fetch('/api/events')
      const data = await res.json()
      setEvents(data)
      setLoading(false)
    } catch (error) {
      console.error(error)
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="inline-block w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <div className="container-custom py-8 md:py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">Events</h1>
            <p className="text-sm text-gray-500 mt-1">
              {events.length} upcoming event{events.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={fetchEvents}
            className="text-sm text-gray-500 hover:text-white transition-colors"
          >
            Refresh
          </button>
        </div>

        {events.length === 0 ? (
          <div className="text-center py-16 bg-[#121212] rounded-xl border border-white/5">
            <div className="text-4xl mb-4 opacity-30">📅</div>
            <h3 className="text-lg text-white font-medium mb-2">No events</h3>
            <p className="text-gray-500 text-sm">Check back later for upcoming events</p>
          </div>
        ) : (
          <div className="space-y-3">
            {events.map((event, index) => (
              <div
                key={event.id}
                className="bg-[#121212] rounded-xl border border-white/5 p-4 md:p-5 hover:border-white/10 transition-colors animate-fade"
                style={{ animationDelay: `${index * 0.04}s` }}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div>
                    <h3 className="text-base font-medium text-white">{event.title}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-500 mt-0.5">
                      <span>{event.business.name}</span>
                      <span className="w-1 h-1 rounded-full bg-gray-700"></span>
                      <span>{event.business.category}</span>
                      {event.business.liveStatus.isLive && (
                        <span className="flex items-center gap-1 text-[10px] text-green-400">
                          <span className="status-dot live"></span>
                          Live
                        </span>
                      )}
                    </div>
                    {event.description && (
                      <p className="text-sm text-gray-400 mt-1 line-clamp-1">{event.description}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-sm text-gray-400">
                        {new Date(event.eventDate).toLocaleDateString()}
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(event.eventDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                    <div className="text-right min-w-[80px]">
                      <div className="text-sm font-medium text-green-400">
                        {event.price > 0 ? `${event.price.toLocaleString()} TZS` : 'Free'}
                      </div>
                      {event.capacity && (
                        <div className="text-[10px] text-gray-500">Cap: {event.capacity}</div>
                      )}
                    </div>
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
