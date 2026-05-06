'use client'

import dynamic from 'next/dynamic'
import { useRef } from 'react'
import { useRouter } from 'next/navigation'
import ShareCard from './ShareCard'

const MapView = dynamic(() => import('@/components/map/MapView'), { ssr: false })

interface Snap {
  id: string
  session_id: string
  drink_type: 'alcohol' | 'water' | 'unknown'
  snapped_at: string
  lat?: number
  lng?: number
}

interface Session {
  id: string
  started_at: string
  ended_at: string
  trail?: { lat: number; lng: number; ts: number | string }[]
}

interface SummaryClientProps {
  session: Session
  snaps: Snap[]
}

function formatDuration(startedAt: string, endedAt: string): string {
  const start = new Date(startedAt).getTime()
  const end = new Date(endedAt).getTime()
  const diffMs = Math.max(0, end - start)
  const totalMinutes = Math.floor(diffMs / 60000)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  if (hours === 0) return `${minutes}m`
  return `${hours}h ${minutes}m`
}

function getHydrationLabel(waterPercent: number): { label: string; color: string } {
  if (waterPercent >= 60) return { label: 'Well Hydrated', color: 'text-sky-400' }
  if (waterPercent >= 40) return { label: 'Moderate', color: 'text-amber-400' }
  return { label: 'Stay Hydrated', color: 'text-red-400' }
}

export default function SummaryClient({ session, snaps }: SummaryClientProps) {
  const router = useRouter()
  const shareCardRef = useRef<HTMLDivElement>(null)

  const totalSnaps = snaps.length
  const alcoholCount = snaps.filter(s => s.drink_type === 'alcohol').length
  const waterCount = snaps.filter(s => s.drink_type === 'water').length
  const waterPercent = totalSnaps > 0 ? Math.round((waterCount / totalSnaps) * 100) : 0
  const duration = session.ended_at
    ? formatDuration(session.started_at, session.ended_at)
    : '—'
  const hydration = getHydrationLabel(waterPercent)

  const sessionDate = new Date(session.started_at).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  const trail = session.trail ?? []

  async function handleShare() {
    if (!shareCardRef.current) return
    try {
      const html2canvas = (await import('html2canvas')).default
      const canvas = await html2canvas(shareCardRef.current, {
        backgroundColor: '#0D0D0D',
        scale: 2,
        useCORS: true,
      })
      const dataUrl = canvas.toDataURL('image/png')

      if (navigator.share && navigator.canShare) {
        const blob = await (await fetch(dataUrl)).blob()
        const file = new File([blob], 'sips-night.png', { type: 'image/png' })
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: 'My night with Sips',
            files: [file],
          })
          return
        }
      }

      // Fallback: download
      const link = document.createElement('a')
      link.download = 'sips-night.png'
      link.href = dataUrl
      link.click()
    } catch (err) {
      console.error('Share failed:', err)
    }
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white flex flex-col">
      {/* Header */}
      <header className="px-6 pt-12 pb-6 text-center">
        <h1
          className="font-serif italic text-4xl tracking-tight"
          style={{ color: '#F59E0B', fontFamily: "'Cormorant Garamond', serif" }}
        >
          sips.
        </h1>
        <p className="mt-1 text-sm tracking-widest uppercase text-zinc-400">your night</p>
      </header>

      {/* Stats Card */}
      <div className="mx-4 rounded-2xl bg-zinc-900 border border-zinc-800 p-6 space-y-5">
        {/* Total snaps */}
        <div className="text-center">
          <span
            className="text-7xl font-bold tabular-nums leading-none"
            style={{ color: '#F59E0B' }}
          >
            {totalSnaps}
          </span>
          <p className="mt-1 text-sm text-zinc-400 tracking-wide">total snaps</p>
        </div>

        {/* Alcohol vs Water */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-zinc-800 p-4 text-center">
            <p className="text-3xl font-bold" style={{ color: '#F59E0B' }}>{alcoholCount}</p>
            <p className="mt-0.5 text-xs text-zinc-400 uppercase tracking-widest">alcohol</p>
          </div>
          <div className="rounded-xl bg-zinc-800 p-4 text-center">
            <p className="text-3xl font-bold text-sky-400">{waterCount}</p>
            <p className="mt-0.5 text-xs text-zinc-400 uppercase tracking-widest">water / soft</p>
          </div>
        </div>

        {/* Hydration score */}
        <div className="rounded-xl bg-zinc-800 p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-400 uppercase tracking-widest">Hydration</span>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full bg-zinc-700 ${hydration.color}`}>
              {hydration.label}
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-zinc-700 overflow-hidden">
            <div
              className="h-full rounded-full bg-sky-400 transition-all duration-700"
              style={{ width: `${waterPercent}%` }}
            />
          </div>
          <p className="text-right text-xs text-sky-400 font-medium">{waterPercent}%</p>
        </div>

        {/* Duration */}
        <div className="flex items-center justify-between px-1">
          <span className="text-xs text-zinc-500 uppercase tracking-widest">Duration</span>
          <span className="text-sm font-semibold text-zinc-200">{duration}</span>
        </div>
      </div>

      {/* Map */}
      {trail.length > 0 && (
        <div className="mx-4 mt-4 rounded-2xl overflow-hidden border border-zinc-800" style={{ height: 220 }}>
          <MapView
            trail={trail.map(p => ({ ...p, ts: Number(p.ts) }))}
            snaps={[]}
          />
        </div>
      )}

      {/* Action Buttons */}
      <div className="mx-4 mt-6 mb-10 space-y-3">
        <button
          onClick={handleShare}
          className="w-full py-4 rounded-2xl font-semibold text-sm tracking-wide text-black"
          style={{ background: '#F59E0B' }}
        >
          Share your night
        </button>
        <button
          onClick={() => router.push('/session')}
          className="w-full py-4 rounded-2xl font-semibold text-sm tracking-wide text-zinc-300 bg-zinc-800 border border-zinc-700"
        >
          Back
        </button>
      </div>

      {/* Hidden ShareCard for html2canvas */}
      <div className="absolute -left-[9999px] top-0 pointer-events-none" aria-hidden="true">
        <ShareCard
          ref={shareCardRef}
          totalDrinks={totalSnaps}
          waterPercent={waterPercent}
          alcoholCount={alcoholCount}
          waterCount={waterCount}
          sessionDate={sessionDate}
        />
      </div>
    </div>
  )
}
