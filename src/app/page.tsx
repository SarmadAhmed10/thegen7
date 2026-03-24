"use client"

import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { LogoCloudSection } from "@/components/sections/logo-cloud-section"
import { Projects } from "@/components/sections/projects"
import { Benefits } from "@/components/sections/benefits"
import { Services } from "@/components/sections/services"
import { Process } from "@/components/sections/process"
import { Testimonials } from "@/components/sections/testimonials"
import { FAQ } from "@/components/sections/faq"
import { Blog } from "@/components/sections/blog"
import { CTA } from "@/components/sections/cta"
import { Footer } from "@/components/sections/footer"

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />
        <LogoCloudSection />
        <Projects />
        <Benefits />
        <Services />
        <Process />
        <Testimonials />
        <FAQ />
        <Blog />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
