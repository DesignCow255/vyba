'use client'

import { useState, useEffect } from 'react'

export default function HistoryPage() {
  const [businesses, setBusinesses] = useState<any[]>([])
  const [selectedId, setSelectedId] = useState<string>('')
  const [history, setHistory] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBusinesses()
  }, [])

  const fetchBusinesses = async () => {
    try {
      const res = await fetch('/api/businesses')
      const data = await res.json()
      setBusinesses(data)
      if (data.length > 0) {
        setSelectedId(data[0].id)
        await fetchHistory(data[0].id)
      }
      setLoading(false)
    } catch (error) {
      console.error(error)
      setLoading(false)
    }
  }

  const fetchHistory = async (id: string) => {
    try {
      const res = await fetch(`/api/businesses/${id}/status/history`)
      const data = await res.json()
      setHistory(data)
    } catch (error) {
      console.error(error)
    }
  }

  const getEmoji = (type: string | null) => {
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
        <div className="inline-block w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <div className="container-custom py-8 md:py-12">
        <h1 className="text-2xl md:text-3xl font-semibold text-white tracking-tight mb-8">History</h1>

        {businesses.length === 0 ? (
          <div className="text-center py-16 bg-[#121212] rounded-xl border border-white/5">
            <div className="text-4xl mb-4 opacity-30">📊</div>
            <h3 className="text-lg text-white font-medium mb-2">No data</h3>
            <p className="text-gray-500 text-sm">Create a venue and update its status</p>
          </div>
        ) : (
          <>
            {/* Selector */}
            <div className="mb-6">
              <select
                value={selectedId}
                onChange={(e) => {
                  setSelectedId(e.target.value)
                  fetchHistory(e.target.value)
                }}
                className="bg-[#121212] border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-blue-500 focus:outline-none w-full md:w-64"
              >
                {businesses.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>

            {history && (
              <div className="space-y-6">
                {/* Current */}
                <div className="bg-[#121212] rounded-xl border border-white/5 p-5">
                  <p className="text-[10px] font-medium text-gray-500 tracking-wider uppercase mb-3">Current Status</p>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{getEmoji(history.currentStatus?.statusType)}</span>
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="text-base font-medium text-white">
                          {history.currentStatus?.statusType?.replace('_', ' ') || 'Offline'}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          history.currentStatus?.isLive 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-gray-700/50 text-gray-400'
                        }`}>
                          {history.currentStatus?.isLive ? 'Live' : 'Offline'}
                        </span>
                      </div>
                      {history.currentStatus?.statusMessage && (
                        <p className="text-sm text-gray-400">{history.currentStatus.statusMessage}</p>
                      )}
                      <p className="text-xs text-gray-600 mt-1">
                        {new Date(history.currentStatus?.lastUpdated).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                {history.history?.length > 0 && (
                  <div className="bg-[#121212] rounded-xl border border-white/5 p-5">
                    <p className="text-[10px] font-medium text-gray-500 tracking-wider uppercase mb-4">Timeline</p>
                    <div className="space-y-4">
                      {history.history.map((entry: any, i: number) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="flex flex-col items-center">
                            <div className={`w-2 h-2 rounded-full ${entry.isLive ? 'bg-green-400' : 'bg-gray-600'}`}></div>
                            {i < history.history.length - 1 && (
                              <div className="w-px h-6 bg-gray-800"></div>
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span>{getEmoji(entry.statusType)}</span>
                              <span className="text-sm text-white">
                                {entry.statusType?.replace('_', ' ') || 'Offline'}
                              </span>
                              <span className={`text-[10px] ${getStatusClass(entry.statusType)}`}>
                                {entry.isLive ? '● Live' : '○ Offline'}
                              </span>
                            </div>
                            {entry.statusMessage && (
                              <p className="text-xs text-gray-400">{entry.statusMessage}</p>
                            )}
                            <p className="text-[10px] text-gray-600">
                              {new Date(entry.timestamp).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
