"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    name: "AI Customer Support Bot",
    year: "2026",
    category: "AI Chatbot",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
  },
  {
    name: "Sales Pipeline Automation",
    year: "2026",
    category: "Workflow Automation",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
  },
  {
    name: "Predictive Analytics Dashboard",
    year: "2025",
    category: "Data & AI",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
  },
  {
    name: "Document Processing AI",
    year: "2025",
    category: "AI Automation",
    image: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=800&h=600&fit=crop",
  },
  {
    name: "AI Content Generation Engine",
    year: "2025",
    category: "Generative AI",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800&h=600&fit=crop",
  },
  {
    name: "Smart Inventory Management",
    year: "2025",
    category: "AI Integration",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=600&fit=crop",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-32 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <p className="text-brand font-semibold text-sm uppercase tracking-widest mb-4">
                Our Projects
              </p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black tracking-tight">
                AI solutions <span className="text-brand">delivered</span>
              </h2>
            </div>
            <p className="text-black/50 max-w-md text-lg">
              We partner with startups and enterprises to deploy AI solutions
              that automate operations and unlock new revenue streams.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ScrollReveal key={project.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-white rounded-2xl overflow-hidden cursor-pointer"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/0 group-hover:bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <ArrowUpRight size={18} className="text-black" />
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-black">{project.name}</h3>
                    <span className="text-sm text-black/30 font-mono">{project.year}</span>
                  </div>
                  <p className="text-sm text-black/40 mt-1">{project.category}</p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="text-center mt-12">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-brand font-semibold hover:gap-4 transition-all"
            >
              View all Case Studies <ArrowUpRight size={18} />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
