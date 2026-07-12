'use client'

import { useState } from 'react'

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
  eventId: string
  eventTitle: string
  businessName: string
  price: number
}

export default function BookingModal({
  isOpen,
  onClose,
  eventId,
  eventTitle,
  businessName,
  price
}: BookingModalProps) {
  const [guests, setGuests] = useState(1)
  const [loading, setLoading] = useState(false)

  if (!isOpen) return null

  const handleBooking = async () => {
    setLoading(true)
    // TODO: Implement actual booking
    setTimeout(() => {
      setLoading(false)
      onClose()
      alert('Booking confirmed!')
    }, 1500)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-[#121212] rounded-xl border border-white/10 p-6 w-full max-w-md animate-fade">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
        >
          ✕
        </button>

        <h3 className="text-lg font-medium text-white">{eventTitle}</h3>
        <p className="text-sm text-gray-400 mt-1">{businessName}</p>

        <div className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1.5">Number of Guests</label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setGuests(Math.max(1, guests - 1))}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-colors"
              >
                −
              </button>
              <span className="text-lg font-medium text-white w-8 text-center">{guests}</span>
              <button
                onClick={() => setGuests(guests + 1)}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-colors"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-white/5">
            <span className="text-sm text-gray-400">Total</span>
            <span className="text-lg font-semibold text-white">
              {(price * guests).toLocaleString()} TZS
            </span>
          </div>

          <button
            onClick={handleBooking}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'Confirm Booking'}
          </button>
        </div>
      </div>
    </div>
  )
}
