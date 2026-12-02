"use client"

import type React from "react"
import { AnimatedSection } from "./animated-section"
import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Send, Phone, MapPin } from "lucide-react"
import { SectionTitle } from "./planets"
import { useState } from "react"
import { BlackHole } from "./black-hole"
import { Magnetic } from "./magnetic"

export function ContactSection() {
  const [name, setName] = useState("")
  const [message, setMessage] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const whatsappNumber = "201122764488"
    const whatsappMessage = `*Name:* ${name}%0A*Message:* ${message}`

    window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, "_blank")

    setName("")
    setMessage("")
  }

  return (
    <AnimatedSection id="contact" className="py-10 sm:py-16">
      <div className="max-w-6xl 2xl:max-w-7xl 4k:max-w-[1520px] mx-auto">
        <SectionTitle
          planet="earth"
          number="05"
          title="Get In Touch"
          subtitle="Open to full-stack projects, Shopify Hydrogen storefronts, and new opportunities."
        />

        <div className="relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none -z-10 w-[min(90vw,460px)] aspect-square flex items-center justify-center opacity-50">
            <BlackHole />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="lg:col-span-5 space-y-5"
            >
              <p className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground leading-snug">
                Have a product to ship or a storefront to build?{" "}
                <span className="text-primary">Let&apos;s build it together.</span>
              </p>

              <div className="rounded-2xl border border-white/[0.09] bg-[#0c101b]/90 backdrop-blur-md divide-y divide-white/[0.07]">
                <a
                  href="mailto:ahmedfahmy900122@gmail.com"
                  data-cursor="MAIL ↗"
                  className="flex items-center gap-3 p-3.5 sm:p-4 text-sm text-foreground/85 hover:text-primary transition-colors min-w-0"
                >
                  <Mail className="w-4 h-4 text-primary shrink-0" />
                  <span className="truncate font-mono text-[11px] xs:text-xs sm:text-[13px]">
                    ahmedfahmy900122@gmail.com
                  </span>
                </a>
                <a
                  href="tel:01122764488"
                  data-cursor="CALL ↗"
                  className="flex items-center gap-3.5 p-4 text-sm text-foreground/85 hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <span className="font-mono text-xs sm:text-[13px]">011 22764488</span>
                </a>
                <div className="flex items-center gap-3.5 p-4 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <span className="font-mono text-xs sm:text-[13px]">Cairo, Egypt · 30.04°N</span>
                </div>
              </div>
            </motion.div>

            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="lg:col-span-7 rounded-2xl border border-white/[0.09] bg-[#0c101b]/90 backdrop-blur-md p-4 xs:p-5 sm:p-8 space-y-5"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[10px] tracking-[0.18em] uppercase text-muted-foreground mb-2"
                >
                  Your Name
                </label>
                <Input
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="bg-[#06080f]/80 border-white/[0.1] focus:border-primary text-sm h-11"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[10px] tracking-[0.18em] uppercase text-muted-foreground mb-2"
                >
                  Message
                </label>
                <Textarea
                  id="contact-message"
                  placeholder="Tell me about your project, timeline, or role..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  className="bg-[#06080f]/80 border-white/[0.1] focus:border-primary text-sm resize-none"
                />
              </div>
              <Magnetic>
                <button
                  type="submit"
                  data-cursor="SEND ↗"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-95 transition-opacity w-full sm:w-auto cursor-pointer"
                >
                  Send via WhatsApp
                  <Send className="w-4 h-4" />
                </button>
              </Magnetic>
            </motion.form>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
