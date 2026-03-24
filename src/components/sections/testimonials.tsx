"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { TestimonialsColumn } from "@/components/ui/testimonials-columns"
import { motion } from "framer-motion"
import { Star, Award, TrendingUp } from "lucide-react"

const testimonials = [
  {
    text: "TheGen7 built an AI chatbot that handles 80% of our customer inquiries automatically. Response time dropped from hours to seconds.",
    image: "https://randomuser.me/api/portraits/women/1.jpg",
    name: "Sarah Mitchell",
    role: "CEO, NovaTech",
  },
  {
    text: "Their workflow automation saved us 200+ hours per month. The ROI was visible within the first 30 days of deployment.",
    image: "https://randomuser.me/api/portraits/men/2.jpg",
    name: "Marcus Chen",
    role: "COO, Pulse Digital",
  },
  {
    text: "The AI-powered analytics dashboard they built gives us predictive insights we never had before. Game-changing for our decision making.",
    image: "https://randomuser.me/api/portraits/women/3.jpg",
    name: "Amira Hassan",
    role: "VP Data, ScaleUp Inc",
  },
  {
    text: "TheGen7 integrated AI into our entire sales pipeline. Lead scoring accuracy improved by 45% and our team closes deals faster.",
    image: "https://randomuser.me/api/portraits/men/4.jpg",
    name: "James Rodriguez",
    role: "Head of Sales, Apex",
  },
  {
    text: "Their AI document processing solution eliminated manual data entry completely. What took 3 people now runs on autopilot.",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
    name: "Emily Zhang",
    role: "Operations Lead, Finova",
  },
  {
    text: "The custom AI agent they built for our legal team reviews contracts 10x faster than our previous process. Absolutely incredible.",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
    name: "Rachel Kim",
    role: "General Counsel, LawTech",
  },
  {
    text: "TheGen7 transformed our content production with AI. We produce 5x more high-quality content with the same team size.",
    image: "https://randomuser.me/api/portraits/men/7.jpg",
    name: "David Okafor",
    role: "CMO, GrowthLab",
  },
  {
    text: "Their AI integration into our e-commerce platform increased personalization and boosted conversions by 32% in 3 months.",
    image: "https://randomuser.me/api/portraits/women/8.jpg",
    name: "Lena Petrov",
    role: "E-commerce Director",
  },
  {
    text: "Working with TheGen7 felt like adding an elite AI division to our company. Professional, fast, and the results speak for themselves.",
    image: "https://randomuser.me/api/portraits/men/9.jpg",
    name: "Alex Turner",
    role: "Founder, Velocity AI",
  },
]

const firstColumn = testimonials.slice(0, 3)
const secondColumn = testimonials.slice(3, 6)
const thirdColumn = testimonials.slice(6, 9)

export function Testimonials() {
  return (
    <section className="py-32 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-brand font-semibold text-sm uppercase tracking-widest mb-4">
              Testimonials
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Trusted by <span className="text-brand">50+</span> businesses
            </h2>
            <p className="text-white/50 max-w-lg mx-auto text-lg mb-8">
              See what our clients say about working with TheGen7.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-8">
              <div className="flex items-center gap-2">
                <Star size={20} className="text-brand fill-brand" />
                <span className="text-2xl font-bold">4.9</span>
                <span className="text-white/40">/5.0</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <Award size={18} className="text-brand" />
                <span className="text-sm font-medium">AI Industry Leader</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <TrendingUp size={18} className="text-brand" />
                <span className="text-sm font-medium">Top AI Agency 2026</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex justify-center gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden"
        >
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </motion.div>
      </div>
    </section>
  )
}
