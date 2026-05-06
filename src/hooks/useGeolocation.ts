// 'use client'
import { useEffect, useRef } from 'react'
import { TrailPoint } from '@/types'

export function useGeolocation(
  onPoint: (p: TrailPoint) => void,
  active: boolean
) {
  const callbackRef = useRef(onPoint)
  callbackRef.current = onPoint

  useEffect(() => {
    if (!active || !navigator.geolocation) return

    const watchId = navigator.geolocation.watchPosition(
      (pos) => callbackRef.current({
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
        ts: Date.now()
      }),
      (err) => console.error('GPS error:', err.message),
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 }
    )

    return () => navigator.geolocation.clearWatch(watchId)
  }, [active])
}
