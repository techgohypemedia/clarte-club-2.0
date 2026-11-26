"use client"

import { motion } from "framer-motion"
import { ViewportVideo } from "@/components/ui/ViewportVideo"

const MOBILE_BANNER_VIDEO = "https://pub-cc1aedfde6bb4a59bc28137b88a01290.r2.dev/KARTHIK%20x%20CC_2.mp4"

export function MotionBannerSection() {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full aspect-[9/16] md:aspect-video lg:aspect-auto lg:h-screen lg:h-[100dvh] lg:min-h-[100dvh] overflow-hidden bg-[#0a0a0c]"
    >
      {/* Downloads/plays only near the viewport and pauses when scrolled away.
          A hidden (display:none) video never intersects, so each breakpoint only plays its own film. */}
      {/* Mobile (< md): portrait film */}
      <ViewportVideo
        src={MOBILE_BANNER_VIDEO}
        rootMargin={400}
        className="absolute inset-0 size-full object-cover object-center md:hidden"
      />
      {/* Desktop (md+): unchanged brand film */}
      <ViewportVideo
        src="/video/clarte-brand-film.mp4"
        rootMargin={400}
        className="absolute inset-0 size-full object-cover object-center hidden md:block"
      />
      {/* Subtle vignette for cinematic depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />
    </motion.section>
  )
}
