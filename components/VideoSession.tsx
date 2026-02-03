'use client'

import { useEffect, useRef, useState } from 'react'

interface VideoSessionProps {
  roomUrl: string
  bookingId: string
  isRenter: boolean
}

export function VideoSession({ roomUrl, bookingId, isRenter }: VideoSessionProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [joined, setJoined] = useState(false)

  useEffect(() => {
    if (!iframeRef.current) return

    // Load Daily.co iframe
    const script = document.createElement('script')
    script.src = 'https://unpkg.com/@daily-co/daily-js/dist/daily-iframe.js'
    script.async = true
    document.body.appendChild(script)

    script.onload = () => {
      // @ts-ignore - Daily.co types
      if (window.DailyIframe) {
        // @ts-ignore
        const callFrame = window.DailyIframe.createFrame(iframeRef.current, {
          showLeaveButton: true,
          iframeStyle: {
            width: '100%',
            height: '600px',
            border: 'none',
            borderRadius: '8px',
          },
        })

        callFrame.join({ url: roomUrl })
          .then(() => {
            setJoined(true)
          })
          .catch((err: any) => {
            console.error('Failed to join room:', err)
          })
      }
    }

    return () => {
      document.body.removeChild(script)
    }
  }, [roomUrl])

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Video Session</h2>
      </div>
      <div ref={iframeRef} className="w-full" style={{ minHeight: '600px' }} />
      {!joined && (
        <div className="text-center py-8 text-gray-500">
          Joining session...
        </div>
      )}
    </div>
  )
}
