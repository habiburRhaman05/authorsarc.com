'use client'

import { useEffect } from 'react'

// Adds the `in` class to .reveal elements as they scroll into view (same effect as the landing page).
export default function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in),.reveal-l:not(.in),.reveal-r:not(.in)')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in')
          io.unobserve(e.target)
        }
      }),
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
