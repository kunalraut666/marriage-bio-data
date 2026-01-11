"use client"

import { biodataContent } from "@/lib/biodata"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap, Briefcase, Building, IndianRupee } from "lucide-react"

export function EducationCareer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { education } = biodataContent

  const items = [
    { icon: GraduationCap, label: "Qualification", value: education.highestQualification },
    { icon: Building, label: "University", value: education.university },
    { icon: Briefcase, label: "Profession", value: education.profession },
    { icon: Building, label: "Company", value: education.company },
  ]

  return (
    <section id="education" className="py-16 md:py-24 px-4" ref={ref}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-10">
            <span className="h-px flex-1 bg-border" />
            <h2 className="font-serif text-2xl md:text-3xl text-primary">Education & Career</h2>
            <span className="h-px flex-1 bg-border" />
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {items.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="bg-card border border-border/50 rounded-lg p-5 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-secondary rounded-md">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{item.label}</p>
                    <p className="text-foreground font-medium text-sm md:text-base">{item.value}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
