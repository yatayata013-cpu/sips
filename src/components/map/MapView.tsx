'use client'

import { useEffect, useRef } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import type { TrailPoint, Snap } from '@/types'
import { MAP_STYLE, TRAIL_LAYER_ID, TRAIL_SOURCE_ID } from '@/lib/constants'

interface MapViewProps {
  trail: TrailPoint[]
  snaps: Snap[]
  center?: [number, number]
}

function buildTrailGeoJSON(trail: TrailPoint[]): GeoJSON.FeatureCollection {
  return {
    type: 'FeatureCollection',
    features: trail.length < 2 ? [] : [{
      type: 'Feature',
      geometry: {
        type: 'LineString',
        coordinates: trail.map(p => [p.lng, p.lat])
      },
      properties: {}
    }]
  }
}

const DEFAULT_CENTER: [number, number] = [139.6917, 35.6895]

export default function MapView({ trail, snaps, center }: MapViewProps) {
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN

  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<mapboxgl.Map | null>(null)
  const markersRef = useRef<Map<string, mapboxgl.Marker>>(new Map())

  // Initialize map
  useEffect(() => {
    if (!token || !containerRef.current) return

    mapboxgl.accessToken = token

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: MAP_STYLE,
      center: center ?? DEFAULT_CENTER,
      zoom: 14,
    })

    map.addControl(new mapboxgl.NavigationControl(), 'top-right')

    map.on('load', () => {
      // Add trail source
      map.addSource(TRAIL_SOURCE_ID, {
        type: 'geojson',
        data: buildTrailGeoJSON([]),
      })

      // Add trail layer
      map.addLayer({
        id: TRAIL_LAYER_ID,
        type: 'line',
        source: TRAIL_SOURCE_ID,
        layout: {
          'line-join': 'round',
          'line-cap': 'round',
        },
        paint: {
          'line-color': '#D4A853',
          'line-width': 3,
          'line-opacity': 0.85,
        },
      })
    })

    mapRef.current = map

    return () => {
      markersRef.current.forEach(marker => marker.remove())
      markersRef.current.clear()
      map.remove()
      mapRef.current = null
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  // Update trail when it changes
  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    const update = () => {
      const source = map.getSource(TRAIL_SOURCE_ID)
      if (source && source.type === 'geojson') {
        source.setData(buildTrailGeoJSON(trail))
      }
    }

    if (map.isStyleLoaded()) {
      update()
    } else {
      map.once('load', update)
    }
  }, [trail])

  // Update snap markers when snaps change
  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    const addMarkers = () => {
      snaps.forEach(snap => {
        if (markersRef.current.has(snap.id)) return

        const el = document.createElement('div')
        el.className = snap.drinkType === 'alcohol'
          ? 'snap-marker-alcohol'
          : 'snap-marker-water'

        const marker = new mapboxgl.Marker({ element: el })
          .setLngLat([snap.lng, snap.lat])
          .addTo(map)

        markersRef.current.set(snap.id, marker)
      })
    }

    if (map.isStyleLoaded()) {
      addMarkers()
    } else {
      map.once('load', addMarkers)
    }
  }, [snaps])

  if (!token) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#0D0D0D]">
        <p className="text-[#888888] text-sm font-sans">
          Map unavailable — NEXT_PUBLIC_MAPBOX_TOKEN not set
        </p>
      </div>
    )
  }

  return <div ref={containerRef} className="w-full h-full" />
}
