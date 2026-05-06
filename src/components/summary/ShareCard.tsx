'use client'

import React from 'react'

interface ShareCardProps {
  totalDrinks: number
  waterPercent: number
  alcoholCount: number
  waterCount: number
  sessionDate: string
}

const ShareCard = React.forwardRef<HTMLDivElement, ShareCardProps>(
  ({ totalDrinks, waterPercent, alcoholCount, waterCount, sessionDate }, ref) => {
    return (
      <div
        ref={ref}
        style={{
          width: 600,
          height: 600,
          background: '#0D0D0D',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 48,
          boxSizing: 'border-box',
          // Subtle amber gradient border via outline + box-shadow
          borderRadius: 24,
          boxShadow: '0 0 0 1.5px rgba(245,158,11,0.35), 0 0 40px 0 rgba(245,158,11,0.08)',
        }}
      >
        {/* Wordmark */}
        <div
          style={{
            position: 'absolute',
            top: 40,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: 'italic',
            fontSize: 36,
            fontWeight: 600,
            color: '#F59E0B',
            letterSpacing: '-0.5px',
          }}
        >
          sips.
        </div>

        {/* Total drinks number */}
        <div
          style={{
            fontSize: 120,
            fontWeight: 700,
            color: '#F59E0B',
            lineHeight: 1,
            fontVariantNumeric: 'tabular-nums',
            letterSpacing: '-4px',
          }}
        >
          {totalDrinks}
        </div>

        {/* Label */}
        <div
          style={{
            marginTop: 8,
            fontSize: 18,
            color: '#A1A1AA',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            fontWeight: 400,
          }}
        >
          drinks tonight
        </div>

        {/* Alcohol / Water breakdown */}
        <div
          style={{
            marginTop: 32,
            display: 'flex',
            gap: 24,
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 32, fontWeight: 700, color: '#F59E0B' }}>{alcoholCount}</div>
            <div style={{ fontSize: 12, color: '#71717A', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 2 }}>
              alcohol
            </div>
          </div>
          <div
            style={{
              width: 1,
              background: '#3F3F46',
              alignSelf: 'stretch',
            }}
          />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 32, fontWeight: 700, color: '#38BDF8' }}>{waterCount}</div>
            <div style={{ fontSize: 12, color: '#71717A', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 2 }}>
              water
            </div>
          </div>
        </div>

        {/* Water ratio bar */}
        <div style={{ marginTop: 36, width: '100%' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 8,
            }}
          >
            <span style={{ fontSize: 12, color: '#71717A', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              water ratio
            </span>
            <span style={{ fontSize: 13, color: '#38BDF8', fontWeight: 600 }}>{waterPercent}%</span>
          </div>
          {/* Track */}
          <div
            style={{
              width: '100%',
              height: 8,
              borderRadius: 9999,
              background: '#27272A',
              overflow: 'hidden',
            }}
          >
            {/* Fill */}
            <div
              style={{
                width: `${waterPercent}%`,
                height: '100%',
                borderRadius: 9999,
                background: '#38BDF8',
              }}
            />
          </div>
        </div>

        {/* Date */}
        <div
          style={{
            position: 'absolute',
            bottom: 40,
            fontSize: 13,
            color: '#52525B',
            fontWeight: 300,
            letterSpacing: '0.05em',
          }}
        >
          {sessionDate}
        </div>
      </div>
    )
  }
)

ShareCard.displayName = 'ShareCard'

export default ShareCard
