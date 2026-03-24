"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { Star, Award, TrendingUp } from "lucide-react"
import Image from "next/image"

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Founder & CEO",
    company: "Nexus Labs",
    quote:
      "TheGen7 transformed our entire brand identity. The team was incredibly strategic and delivered results that exceeded every expectation. Our conversion rate doubled within 3 months.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Marcus Chen",
    role: "Head of Marketing",
    company: "Pulse Digital",
    quote:
      "Working with TheGen7 was a game-changer. They understood our vision immediately and executed flawlessly. The website they built for us is the best we've ever had — and the numbers prove it.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  },
]

export function Testimonials() {
  return (
    <section className="py-32 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-brand font-semibold text-sm uppercase tracking-widest mb-4">
              Reviews
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8">
              Trusted by <span className="text-brand">30+</span> teams
            </h2>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-8 mt-8">
              <div className="flex items-center gap-2">
                <Star size={20} className="text-brand fill-brand" />
                <span className="text-2xl font-bold">4.9</span>
                <span className="text-white/40">/5.0</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <Award size={18} className="text-brand" />
                <span className="text-sm font-medium">Industry Leader</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <TrendingUp size={18} className="text-brand" />
                <span className="text-sm font-medium">Top 10%</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, i) => (
            <ScrollReveal key={testimonial.name} delay={i * 0.15}>
              <div className="bg-white/5 rounded-2xl p-8 md:p-10 border border-white/5 hover:border-brand/20 transition-colors">
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star
                      key={j}
                      size={16}
                      className="text-brand fill-brand"
                    />
                  ))}
                </div>

                <p className="text-lg text-white/70 leading-relaxed mb-8">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                <div className="flex items-center gap-4">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-white/40">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
