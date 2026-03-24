"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useSpring, useTransform } from "framer-motion"

interface CounterProps {
  target: number
  suffix?: string
  prefix?: string
  className?: string
  duration?: number
}

export function Counter({ target, suffix = "", prefix = "", className = "", duration = 2 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const springValue = useSpring(0, { duration: duration * 1000 })
  const display = useTransform(springValue, (v) => `${prefix}${Math.round(v)}${suffix}`)

  useEffect(() => {
    if (isVisible) springValue.set(target)
  }, [isVisible, target, springValue])

  return <motion.span ref={ref} className={className}>{display}</motion.span>
}
