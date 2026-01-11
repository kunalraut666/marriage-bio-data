"use client"

import { biodataContent } from "@/lib/biodata"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Phone, Mail, MessageCircle, MapPin } from "lucide-react"

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { contact, personal } = biodataContent

  return (
    <section id="contact" className="py-16 md:py-24 px-4 bg-primary text-primary-foreground" ref={ref}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-10">
            <span className="h-px flex-1 bg-primary-foreground/30" />
            <h2 className="font-serif text-2xl md:text-3xl">Contact Us</h2>
            <span className="h-px flex-1 bg-primary-foreground/30" />
          </div>

          <p className="text-center text-primary-foreground/80 mb-10">
            {"Interested in knowing more about"} {personal.fullName}? {"Feel free to reach out to the family."}
          </p>

          {/* Contact cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {/* Phone */}
            <a
              href={`tel:${contact.parentContact}`}
              className="flex items-center gap-4 p-4 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
            >
              <div className="p-3 bg-primary-foreground/20 rounded-full">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-primary-foreground/70">Parent Contact</p>
                <p className="font-medium">{contact.parentContact}</p>
              </div>
            </a>

            {/* Email */}
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-4 p-4 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
            >
              <div className="p-3 bg-primary-foreground/20 rounded-full">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-primary-foreground/70">Email</p>
                <p className="font-medium">{contact.email}</p>
              </div>
            </a>
          </div>

          {/* WhatsApp button - prominent for mobile */}
          <motion.a
            href={`https://wa.me/${contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex items-center justify-center gap-3 w-full p-4 bg-[#25D366] text-white rounded-lg font-medium hover:bg-[#20BD5C] transition-colors touch-manipulation"
          >
            <MessageCircle className="w-5 h-5" />
            Chat on WhatsApp
          </motion.a>

          {/* Address */}
          <div className="mt-8 flex items-center justify-center gap-2 text-primary-foreground/70 text-sm">
            <MapPin className="w-4 h-4" />
            <span>{contact.address}</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
