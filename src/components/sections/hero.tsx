"use client"

import { motion } from "framer-motion"
import { ShaderAnimation } from "@/components/ui/shader-animation"
import AnimatedTextCycle from "@/components/ui/animated-text-cycle"
import { SpecialText } from "@/components/ui/special-text"
import ButtonWithIcon from "@/components/ui/button-with-icon"
import { ArrowDown } from "lucide-react"
import Image from "next/image"

const services = [
  { num: "01", name: "AI Chatbots" },
  { num: "02", name: "Workflow Automation" },
  { num: "03", name: "AI Consulting" },
  { num: "04", name: "Data Analytics" },
  { num: "05", name: "Custom AI Solutions" },
]

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Shader background */}
      <ShaderAnimation />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/50 z-[1]" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center gap-3 mb-6"
            >
              <Image src="/logo-icon.png" alt="TheGen7" width={32} height={32} className="object-contain" />
              <SpecialText className="text-white/60 text-sm" inView speed={30}>
                AI-Powered Business Transformation
              </SpecialText>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tighter mb-8"
            >
              We build{" "}
              <AnimatedTextCycle
                words={[
                  "AI agents",
                  "workflows",
                  "chatbots",
                  "automations",
                  "intelligence",
                ]}
                interval={3000}
                className="text-brand"
              />{" "}
              that scale
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg text-white/60 max-w-md mb-10"
            >
              AI integration agency specializing in workflow automation,
              intelligent chatbots, and custom AI solutions that transform
              how businesses operate and grow.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <ButtonWithIcon href="#contact">
                Book a Free Consultation
              </ButtonWithIcon>
              <a
                href="#projects"
                className="inline-flex items-center px-8 py-4 text-sm font-semibold text-white border border-white/20 rounded-full hover:bg-white/10 transition-all"
              >
                View Our Work
              </a>
            </motion.div>
          </div>

          {/* Right — service list */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="hidden lg:block"
          >
            <div className="space-y-6">
              {services.map((service, i) => (
                <motion.div
                  key={service.num}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                  className="flex items-center gap-6 group cursor-pointer"
                >
                  <span className="text-brand/60 text-sm font-mono">{service.num}</span>
                  <span className="text-2xl font-light text-white/80 group-hover:text-brand transition-colors duration-300">
                    {service.name}
                  </span>
                  <div className="flex-1 h-px bg-white/10 group-hover:bg-brand/30 transition-colors duration-300" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown size={20} className="text-white/40" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
