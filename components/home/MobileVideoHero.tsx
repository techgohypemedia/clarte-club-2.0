"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

const MOBILE_HERO_VIDEO = "https://pub-cc1aedfde6bb4a59bc28137b88a01290.r2.dev/hero-mobile.mp4"

// Mobile-only hero (< 768px): a full-screen looping video. Desktop keeps the scroll-driven frame sequence.
export function MobileVideoHero() {
  // Only mount the <video> on mobile so desktop never downloads it
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)")
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  return (
    <section className="relative h-[100dvh] w-full overflow-hidden bg-black md:hidden">
      {isMobile && (
        <video
          className="absolute inset-0 size-full object-cover"
          src={MOBILE_HERO_VIDEO}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
        />
      )}

      {/* Subtle vignette for header/CTA legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />

      <div className="absolute inset-x-0 bottom-0 flex justify-center pb-16">
        <Link
          href="/collections"
          className="inline-flex items-center justify-center rounded-full border border-[#C9B07A]/50 bg-black/70 px-6 py-2.5 font-heading text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-xl active:scale-95"
        >
          Explore Collections
        </Link>
      </div>
    </section>
  )
}
