"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

const articles = [
  {
    title: "How to Choose the Right Web Design Agency in 2025",
    date: "Oct 15, 2025",
    category: "Strategy",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
  },
  {
    title: "Measuring the ROI of Your Website Redesign",
    date: "Oct 8, 2025",
    category: "Analytics",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
  },
  {
    title: "Landing Page Conversion: The Complete Guide",
    date: "Sep 28, 2025",
    category: "Marketing",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&h=400&fit=crop",
  },
  {
    title: "Building Design Systems That Scale",
    date: "Sep 20, 2025",
    category: "Design",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
  },
  {
    title: "The Future of Branding in the AI Era",
    date: "Sep 12, 2025",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
  },
  {
    title: "Why Your Startup Needs a Brand Strategy Before a Website",
    date: "Sep 5, 2025",
    category: "Strategy",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop",
  },
]

export function Blog() {
  return (
    <section className="py-32 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <p className="text-brand font-semibold text-sm uppercase tracking-widest mb-4">
                Resources
              </p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black tracking-tight">
                Latest <span className="text-brand">articles</span>
              </h2>
            </div>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-brand font-semibold hover:gap-4 transition-all"
            >
              Discover all articles <ArrowUpRight size={18} />
            </a>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, i) => (
            <ScrollReveal key={article.title} delay={i * 0.08}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="group bg-white rounded-2xl overflow-hidden cursor-pointer"
              >
                <div className="aspect-[3/2] relative overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-semibold text-brand uppercase tracking-wider">
                      {article.category}
                    </span>
                    <span className="text-xs text-black/30">{article.date}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-black group-hover:text-brand transition-colors leading-snug">
                    {article.title}
                  </h3>
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
