"use client"

import { biodataContent } from "@/lib/biodata"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function PersonalDetails() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { personal } = biodataContent

  const details = [
    { label: "Full Name", value: personal.fullName },
    { label: "Date of Birth", value: personal.dateOfBirth },
    { label: "Age", value: personal.age },
    { label: "Height", value: personal.height },
    { label: "Religion", value: personal.religion },
    { label: "Mother Tongue", value: personal.motherTongue },
    { label: "Current City", value: personal.currentCity },
    { label: "Native Place", value: personal.nativePlace },
  ]

  return (
    <section id="personal" className="py-16 md:py-24 px-4 bg-card" ref={ref}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-10">
            <span className="h-px flex-1 bg-border" />
            <h2 className="font-serif text-2xl md:text-3xl text-primary">Personal Details</h2>
            <span className="h-px flex-1 bg-border" />
          </div>

          {/* Details grid */}
          <div className="space-y-4">
            {details.map((detail, index) => (
              <motion.div
                key={detail.label}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex flex-col sm:flex-row sm:items-center py-3 border-b border-border/50 last:border-0"
              >
                <span className="text-muted-foreground text-sm uppercase tracking-wider min-w-[140px] mb-1 sm:mb-0">
                  {detail.label}
                </span>
                <span className="text-foreground font-medium">{detail.value}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
