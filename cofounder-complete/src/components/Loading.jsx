import React from 'react'
import { motion } from 'framer-motion'

export default function Loading() {
  return (
    <div className="min-h-screen bg-dark text-light flex items-center justify-center relative overflow-hidden">
      {/* Video Background */}
      <video
  autoPlay
  muted
  loop
  playsInline
  preload="auto"
  className="absolute inset-0 w-full h-full object-cover opacity-20"
>
  <source src="/videos/bg.mp4" type="video/mp4" />
</video>

      <div className="absolute inset-0 bg-gradient-to-br from-dark/95 via-dark/90 to-dark/95" />

      <div className="relative z-10 text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full mx-auto mb-6"
        />
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-xl font-semibold"
        >
          Loading...
        </motion.div>
      </div>
    </div>
  )
}
