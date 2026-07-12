'use client'

interface StatusBadgeProps {
  statusType: string | null
  statusMessage: string | null
  isLive: boolean
  showLabel?: boolean
}

export default function StatusBadge({ 
  statusType, 
  statusMessage, 
  isLive,
  showLabel = true 
}: StatusBadgeProps) {
  const getStatusEmoji = (type: string | null) => {
    const emojis: Record<string, string> = {
      'nyama_choma_ready': '🍖',
      'samaki_ready': '🐟',
      'buffet_ready': '🍽️',
      'happy_hour': '🍺',
      'live_band': '🎸',
      'dj_started': '🎧',
      'football_live': '⚽',
      'karaoke': '🎤',
      'ladies_night': '👩',
      'full': '🏠',
      'almost_full': '⚠️'
    }
    return emojis[type || ''] || '📍'
  }

  const getStatusColor = (type: string | null) => {
    const colors: Record<string, string> = {
      'happy_hour': 'status-happy_hour',
      'live_band': 'status-live_band',
      'dj_started': 'status-dj_started',
      'nyama_choma_ready': 'status-nyama_choma_ready',
      'samaki_ready': 'status-samaki_ready',
      'buffet_ready': 'status-buffet_ready',
      'football_live': 'status-football_live',
      'karaoke': 'status-karaoke',
      'ladies_night': 'status-ladies_night',
      'full': 'status-full',
      'almost_full': 'status-almost_full'
    }
    return colors[type || ''] || 'text-gray-400'
  }

  if (!isLive) {
    return (
      <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-800/50 text-gray-500 rounded-full text-xs font-medium border border-gray-700/50">
        <span className="w-1.5 h-1.5 bg-gray-500 rounded-full"></span>
        Offline
      </div>
    )
  }

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border border-current/20 ${getStatusColor(statusType)}`}>
      <span className="w-1.5 h-1.5 bg-current rounded-full animate-pulse"></span>
      {getStatusEmoji(statusType)}
      {showLabel && (statusType?.replace('_', ' ') || 'Live')}
      {statusMessage && (
        <span className="opacity-75 text-[10px] font-normal ml-1">
          • {statusMessage}
        </span>
      )}
    </div>
  )
}
