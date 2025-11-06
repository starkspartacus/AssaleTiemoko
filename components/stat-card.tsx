"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"

interface StatCardProps {
  number: number
  suffix?: string
  label: string
  icon?: React.ReactNode
  delay?: number
}

export function StatCard({ number, suffix = "", label, icon, delay = 0 }: StatCardProps) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    const steps = 60
    const increment = number / steps
    const stepDuration = duration / steps

    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= number) {
        setCount(number)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, stepDuration)

    return () => clearInterval(timer)
  }, [isVisible, number])

  return (
    <Card
      ref={ref}
      className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      style={{ animationDelay: `${delay}ms` }}
    >
      <CardContent className="pt-8 text-center">
        {icon && <div className="flex justify-center mb-4">{icon}</div>}
        <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
          {count}
          {suffix}
        </div>
        <p className="text-muted-foreground font-medium">{label}</p>
      </CardContent>
    </Card>
  )
}
