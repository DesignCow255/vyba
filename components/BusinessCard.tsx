'use client'

import StatusBadge from './StatusBadge'

interface BusinessCardProps {
  id: string
  name: string
  category: string
  city: string
  logoUrl: string | null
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

export default function BusinessCard({ 
  name, 
  category, 
  city, 
  coverUrl,
  status,
  upcomingEvents 
}: BusinessCardProps) {
  return (
    <div className="group relative bg-gradient-to-br from-gray-900/80 to-gray-950/80 rounded-xl overflow-hidden border border-white/5 hover:border-white/15 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/5 hover:-translate-y-1">
      {/* Cover Image */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-r from-gray-800 to-gray-700">
        {coverUrl ? (
          <img 
            src={coverUrl} 
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <span className="text-5xl opacity-20">🏢</span>
          </div>
        )}
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent"></div>
        
        {/* Live Badge */}
        {status.isLive && (
          <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 bg-red-500/90 backdrop-blur-sm text-white text-xs font-bold rounded-full shadow-lg">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
            LIVE
          </div>
        )}
        
        {/* Status Badge */}
        <div className="absolute bottom-3 left-3">
          <StatusBadge 
            statusType={status.statusType}
            statusMessage={null}
            isLive={status.isLive}
            showLabel={true}
          />
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        {/* Name & Category */}
        <div>
          <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
            {name}
          </h3>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>{category}</span>
            <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
            <span>{city}</span>
          </div>
        </div>

        {/* Status Message */}
        {status.statusMessage && status.isLive && (
          <p className="text-sm text-gray-300 bg-white/5 rounded-lg px-3 py-2 border border-white/5">
            {status.statusMessage}
          </p>
        )}

        {/* Events */}
        {upcomingEvents.length > 0 && (
          <div className="pt-3 border-t border-white/5">
            <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest mb-2">
              Upcoming Events
            </p>
            {upcomingEvents.slice(0, 2).map((event) => (
              <div key={event.id} className="flex items-center justify-between text-sm">
                <span className="text-gray-300">{event.title}</span>
                <div className="flex items-center gap-2">
                  <span className="text-gray-500 text-xs">
                    {new Date(event.eventDate).toLocaleDateString()}
                  </span>
                  {event.price > 0 && (
                    <span className="text-green-400 font-medium">
                      {event.price.toLocaleString()} TZS
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Last Updated */}
        <div className="text-[10px] text-gray-500 pt-2 border-t border-white/5">
          Updated {new Date(status.lastUpdated).toLocaleTimeString()}
        </div>
      </div>
    </div>
  )
}
