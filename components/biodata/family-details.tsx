"use client"

import { biodataContent } from "@/lib/biodata"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Users } from "lucide-react"

export function FamilyDetails() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { family } = biodataContent

  const details = [
    { label: "Father", value: `${family.fatherName} - ${family.fatherOccupation}` },
    { label: "Mother", value: `${family.motherName} - ${family.motherOccupation}` }
  ]

  return (
    <section id="family" className="py-16 md:py-24 px-4 bg-card" ref={ref}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-10">
            <span className="h-px flex-1 bg-border" />
            <h2 className="font-serif text-2xl md:text-3xl text-primary">Family Details</h2>
            <span className="h-px flex-1 bg-border" />
          </div>

          {/* Family icon */}
          <div className="flex justify-center mb-8">
            <div className="p-4 bg-secondary rounded-full">
              <Users className="w-8 h-8 text-primary" />
            </div>
          </div>

          {/* Details list */}
          <div className="space-y-4">
            {details.map((detail, index) => (
              <motion.div
                key={detail.label}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex flex-col sm:flex-row sm:items-center py-3 border-b border-border/50 last:border-0"
              >
                <span className="text-muted-foreground text-sm uppercase tracking-wider min-w-[100px] mb-1 sm:mb-0">
                  {detail.label}
                </span>
                <span className="text-foreground font-medium text-sm md:text-base">{detail.value}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
