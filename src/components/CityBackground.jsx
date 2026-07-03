import { useMemo, useState } from 'react'

// Night City wallpaper (AI-generated, self-hosted webp) layered with live
// effects: slow drift zoom, rain, air-traffic light streaks and haze.

function mulberry32(seed) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export default function CityBackground() {
  const [loaded, setLoaded] = useState(false)
  const drops = useMemo(() => {
    const rand = mulberry32(7)
    return Array.from({ length: 34 }, () => ({
      left: rand() * 100,
      dur: 0.9 + rand() * 1.4,
      delay: rand() * 3,
      opacity: 0.25 + rand() * 0.5,
    }))
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden select-none" aria-hidden="true">
      {/* base gradient shown until the image is in */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, #05060a 0%, #0a0c18 45%, #17130f 80%, #0d0a08 100%)',
        }}
      />
      {/* Night City wallpaper with a very slow drift */}
      <img
        src="/wallpaper.webp"
        alt=""
        width="1376"
        height="768"
        fetchPriority="high"
        onLoad={() => setLoaded(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        style={{ animation: 'bg-drift 55s ease-in-out infinite alternate' }}
      />
      {/* tint to pull the photo toward the UI palette + keep top readable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(5,6,10,0.82) 0%, rgba(5,6,10,0.35) 30%, rgba(5,6,10,0.12) 55%, rgba(5,6,10,0.3) 100%)',
        }}
      />
      {/* flying vehicle light streaks */}
      <div className="fly-streak absolute left-0 top-[30%] h-px w-24" style={{ background: 'linear-gradient(to right, transparent, rgba(245,217,10,0.9))', boxShadow: '0 0 8px rgba(245,217,10,0.8)' }} />
      <div className="fly-streak absolute left-0 top-[19%] h-px w-16" style={{ background: 'linear-gradient(to right, transparent, rgba(24,224,255,0.7))', boxShadow: '0 0 6px rgba(24,224,255,0.7)', animationDelay: '6s', animationDuration: '19s' }} />
      {/* rain */}
      <div className="absolute inset-0">
        {drops.map((d, i) => (
          <span
            key={i}
            className="rain-drop"
            style={{
              left: `${d.left}%`,
              animationDuration: `${d.dur}s`,
              animationDelay: `${d.delay}s`,
              opacity: d.opacity,
            }}
          />
        ))}
      </div>
      {/* ground haze */}
      <div className="absolute inset-x-0 bottom-0 h-40" style={{ background: 'linear-gradient(to top, rgba(5,6,10,0.92), transparent)' }} />
    </div>
  )
}
