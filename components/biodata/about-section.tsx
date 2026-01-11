"use client"

import { biodataContent } from "@/lib/biodata"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-16 md:py-24 px-4" ref={ref}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-8">
            <span className="h-px flex-1 bg-border" />
            <h2 className="font-serif text-2xl md:text-3xl text-primary">About Me</h2>
            <span className="h-px flex-1 bg-border" />
          </div>

          {/* About text */}
          <p className="text-foreground/80 leading-relaxed text-base md:text-lg text-center">{biodataContent.about}</p>
        </motion.div>
      </div>
    </section>
  )
}
