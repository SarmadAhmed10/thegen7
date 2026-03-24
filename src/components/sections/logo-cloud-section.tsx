"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { LogoCloud } from "@/components/ui/logo-cloud"

export function LogoCloudSection() {
  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="mb-8 text-center font-medium text-lg text-white/40 tracking-tight md:text-2xl">
            Powered by the tools we{" "}
            <span className="font-semibold text-brand">integrate</span> for you
          </h2>
          <LogoCloud />
        </ScrollReveal>
      </div>
    </section>
  )
}
