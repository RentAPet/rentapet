const DAILY_API_KEY = process.env.DAILY_API_KEY
const DAILY_DOMAIN = process.env.NEXT_PUBLIC_DAILY_DOMAIN

export interface DailyRoom {
  id: string
  name: string
  url: string
  config: {
    max_participants: number
    nbf?: number
    exp?: number
  }
}

export async function createDailyRoom(
  bookingId: string,
  scheduledAt: Date
): Promise<DailyRoom> {
  if (!DAILY_API_KEY || !DAILY_DOMAIN) {
    throw new Error('Daily.co API key or domain not configured')
  }

  const nbf = Math.floor(scheduledAt.getTime() / 1000) - 300 // 5 minutes before
  const exp = Math.floor(scheduledAt.getTime() / 1000) + 3600 // 1 hour after

  const response = await fetch('https://api.daily.co/v1/rooms', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${DAILY_API_KEY}`,
    },
    body: JSON.stringify({
      name: `booking-${bookingId}`,
      privacy: 'private',
      config: {
        max_participants: 3,
        nbf,
        exp,
        enable_chat: true,
        enable_screenshare: true,
      },
    }),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Failed to create Daily room: ${error}`)
  }

  const data = await response.json()
  return {
    id: data.id,
    name: data.name,
    url: data.url,
    config: data.config,
  }
}

export async function deleteDailyRoom(roomId: string): Promise<void> {
  if (!DAILY_API_KEY) {
    throw new Error('Daily.co API key not configured')
  }

  const response = await fetch(`https://api.daily.co/v1/rooms/${roomId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${DAILY_API_KEY}`,
    },
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Failed to delete Daily room: ${error}`)
  }
}
