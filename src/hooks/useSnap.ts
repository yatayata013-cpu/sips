// 'use client'
import { useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useSessionStore } from '@/stores/sessionStore'
import { Snap, DrinkType } from '@/types'

interface UseSnapResult {
  snap: Snap | null
  isLoading: boolean
  error: string | null
  captureSnap: (base64: string, mimeType: string) => Promise<void>
}

export function useSnap(): UseSnapResult {
  const [snap, setSnap] = useState<Snap | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const session = useSessionStore((s) => s.session)
  const addSnap = useSessionStore((s) => s.addSnap)

  const captureSnap = useCallback(async (base64: string, mimeType: string) => {
    setIsLoading(true)
    setError(null)

    try {
      // Get one-shot GPS position
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        if (!navigator.geolocation) {
          reject(new Error('Geolocation not supported'))
          return
        }
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 5000
        })
      })

      const { latitude: lat, longitude: lng } = position.coords

      // POST to /api/snap for drink type classification
      const apiResponse = await fetch('/api/snap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: base64, mimeType })
      })

      if (!apiResponse.ok) {
        throw new Error(`API error: ${apiResponse.statusText}`)
      }

      const { drinkType: drink_type }: { drinkType: DrinkType } = await apiResponse.json()

      // Insert snap into Supabase
      const supabase = createClient()

      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Not authenticated')
      if (!session) throw new Error('No active session')

      const { data, error: dbError } = await supabase
        .from('snaps')
        .insert({
          session_id: session.id,
          user_id: user.id,
          drink_type,
          lat,
          lng
        })
        .select()
        .single()

      if (dbError) throw new Error(dbError.message)

      const newSnap: Snap = {
        id: data.id,
        sessionId: data.session_id,
        drinkType: data.drink_type,
        lat: data.lat,
        lng: data.lng,
        snappedAt: data.snapped_at
      }

      setSnap(newSnap)
      addSnap(newSnap)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setIsLoading(false)
    }
  }, [session, addSnap])

  return { snap, isLoading, error, captureSnap }
}
