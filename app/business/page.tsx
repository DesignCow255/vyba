'use client'

import { useState, useEffect } from 'react'

interface Business {
  id: string
  name: string
  category: string
  city: string
  liveStatus: {
    statusType: string | null
    statusMessage: string | null
    isLive: boolean
    lastUpdated: string
  }
}

export default function BusinessDashboard() {
  const [businesses, setBusinesses] = useState<Business[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  useEffect(() => {
    fetchBusinesses()
  }, [])

  const fetchBusinesses = async () => {
    try {
      const res = await fetch('/api/businesses')
      const data = await res.json()
      setBusinesses(data)
      if (data.length > 0) setSelectedId(data[0].id)
      setLoading(false)
    } catch (error) {
      console.error(error)
      setLoading(false)
    }
  }

  const updateStatus = async (businessId: string, data: any) => {
    try {
      const res = await fetch(`/api/businesses/${businessId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      if (res.ok) {
        await fetchBusinesses()
        showToast('Status updated')
      }
    } catch (error) {
      console.error(error)
      showToast('Error updating status', true)
    }
  }

  const showToast = (message: string, isError = false) => {
    const toast = document.createElement('div')
    toast.className = `fixed bottom-4 right-4 px-4 py-2 rounded-lg text-sm ${
      isError ? 'bg-red-500/20 text-red-400 border border-red-500/20' : 'bg-green-500/20 text-green-400 border border-green-500/20'
    } backdrop-blur-sm z-50 animate-fade`
    toast.textContent = message
    document.body.appendChild(toast)
    setTimeout(() => toast.remove(), 2500)
  }

  const statusOptions = [
    { label: 'Happy Hour', type: 'happy_hour', emoji: '🍺' },
    { label: 'Live Band', type: 'live_band', emoji: '🎸' },
    { label: 'DJ', type: 'dj_started', emoji: '🎧' },
    { label: 'Nyama Choma', type: 'nyama_choma_ready', emoji: '🍖' },
    { label: 'Buffet', type: 'buffet_ready', emoji: '🍽️' },
    { label: 'Football', type: 'football_live', emoji: '⚽' },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <div className="container-custom py-8 md:py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">Manage your venue status</p>
          </div>
          <button
            onClick={fetchBusinesses}
            className="text-sm text-gray-500 hover:text-white transition-colors"
          >
            Refresh
          </button>
        </div>

        {businesses.length === 0 ? (
          <div className="text-center py-16 bg-[#121212] rounded-xl border border-white/5">
            <div className="text-4xl mb-4 opacity-30">🏢</div>
            <h3 className="text-lg text-white font-medium mb-2">No venues</h3>
            <p className="text-gray-500 text-sm">Create a venue to get started</p>
          </div>
        ) : (
          <div className="space-y-4">
            {businesses.map((business) => (
              <div
                key={business.id}
                className="bg-[#121212] rounded-xl border border-white/5 p-5 hover:border-white/10 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  {/* Info */}
                  <div>
                    <h3 className="text-base font-medium text-white">{business.name}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-500 mt-0.5">
                      <span>{business.category}</span>
                      <span className="w-1 h-1 rounded-full bg-gray-700"></span>
                      <span>{business.city}</span>
                      <span className="flex items-center gap-1.5">
                        <span className={`status-dot ${business.liveStatus?.isLive ? 'live' : 'offline'}`}></span>
                        <span className="text-xs">
                          {business.liveStatus?.isLive ? 'Live' : 'Offline'}
                        </span>
                      </span>
                    </div>
                    {business.liveStatus?.statusMessage && (
                      <p className="text-sm text-gray-400 mt-1">
                        {business.liveStatus.statusMessage}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {statusOptions.map((opt) => (
                      <button
                        key={opt.type}
                        onClick={() => updateStatus(business.id, {
                          statusType: opt.type,
                          statusMessage: `${opt.label} is on!`,
                          isLive: true
                        })}
                        className="px-3 py-1.5 text-xs bg-white/5 hover:bg-white/10 rounded-full text-gray-300 transition-colors"
                      >
                        {opt.emoji} {opt.label}
                      </button>
                    ))}
                    <button
                      onClick={() => updateStatus(business.id, {
                        statusType: null,
                        statusMessage: 'Closed',
                        isLive: false
                      })}
                      className="px-3 py-1.5 text-xs bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-full transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>

                {/* Timestamp */}
                <div className="mt-3 text-[10px] text-gray-600 border-t border-white/5 pt-3">
                  Last updated: {business.liveStatus?.lastUpdated 
                    ? new Date(business.liveStatus.lastUpdated).toLocaleString()
                    : 'Never'
                  }
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
