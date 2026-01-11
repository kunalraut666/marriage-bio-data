"use client"

import { biodataContent } from "@/lib/biodata"
import Image from "next/image"
import { motion } from "framer-motion"

export function HeroSection() {
  const { personal } = biodataContent

  return (
    <section className="min-h-[90vh] flex flex-col items-center justify-center px-4 py-12 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto"
      >
        {/* Decorative element */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="h-px w-12 bg-primary/40" />
          <span className="text-accent text-2xl">✦</span>
          <span className="h-px w-12 bg-primary/40" />
        </div>

        {/* Profile Photo */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative w-48 h-48 md:w-56 md:h-56 mx-auto mb-8"
        >
          <div className="absolute inset-0 rounded-full border-4 border-accent/30" />
          <div className="absolute inset-2 rounded-full border-2 border-primary/20" />
          <Image
            src={personal.profilePhoto || "/placeholder.svg"}
            alt={personal.fullName}
            fill
            className="object-cover rounded-full p-3"
            priority
          />
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary mb-4 text-balance"
        >
          {personal.fullName}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-muted-foreground text-base md:text-lg mb-8 tracking-wide"
        >
          {personal.tagline}
        </motion.p>

        {/* Quick stats */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm text-muted-foreground"
        >
          <span className="flex items-center gap-2">
            <span className="text-accent">●</span>
            {personal.age}
          </span>
          <span className="flex items-center gap-2">
            <span className="text-accent">●</span>
            {personal.height}
          </span>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-12 md:mt-16"
        >
          <a
            href="#about"
            className="inline-flex flex-col items-center text-muted-foreground hover:text-primary transition-colors"
          >
            <span className="text-xs tracking-widest uppercase mb-2">Scroll</span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              className="text-xl"
            >
              ↓
            </motion.span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
