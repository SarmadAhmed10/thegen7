"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

const articles = [
  {
    title: "How AI Chatbots Are Replacing Traditional Customer Support in 2026",
    date: "Mar 15, 2026",
    category: "AI Chatbots",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
  },
  {
    title: "5 AI Workflow Automations Every SaaS Company Needs",
    date: "Mar 8, 2026",
    category: "Automation",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
  },
  {
    title: "Building RAG Systems: The Complete Guide for Businesses",
    date: "Feb 28, 2026",
    category: "AI Engineering",
    image: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=600&h=400&fit=crop",
  },
  {
    title: "AI Agents vs. Chatbots: What Your Business Actually Needs",
    date: "Feb 20, 2026",
    category: "Strategy",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
  },
  {
    title: "The ROI of AI Integration: Real Numbers from Real Businesses",
    date: "Feb 12, 2026",
    category: "Case Study",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop",
  },
  {
    title: "How to Prepare Your Business Data for AI Automation",
    date: "Feb 5, 2026",
    category: "Data Strategy",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&h=400&fit=crop",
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
                Latest <span className="text-brand">insights</span>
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
