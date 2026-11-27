import { useEffect } from 'react'

import { SiteHeader } from '@/components/getstarted/Chrome'

import Hero from '@/components/Hero'

import Marquee from '@/components/Marquee'

import Stats from '@/components/Stats'

import Templates from '@/components/Templates'

import Features from '@/components/Features'

import HowItWorks from '@/components/HowItWorks'

import Dashboard from '@/components/Dashboard'

import Gallery from '@/components/Gallery'

import Founder from '@/components/Founder'

import Reviews from '@/components/Reviews'

import Pricing from '@/components/Pricing'

import Faq from '@/components/Faq'

import FinalCta from '@/components/FinalCta'

import Newsletter from '@/components/Newsletter'

import Footer from '@/components/Footer'



export default function Landing() {

  useEffect(() => {

    const $$ = (s) => [...document.querySelectorAll(s)]

    const cleanups = []



    // scroll progress

    const prog = document.getElementById('progress')

    const onScroll = () => {

      const h = document.documentElement.scrollHeight - innerHeight

      prog.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%'

    }

    addEventListener('scroll', onScroll, { passive: true }); onScroll()

    cleanups.push(() => removeEventListener('scroll', onScroll))



    // reveal on scroll

    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.12 })

    $$('.reveal,.reveal-l,.reveal-r').forEach((el) => io.observe(el))

    cleanups.push(() => io.disconnect())



    // count-up numbers

    const cio = new IntersectionObserver((es) => es.forEach((e) => {

      if (!e.isIntersecting) return

      cio.unobserve(e.target)

      const el = e.target

      const to = +el.dataset.count, dec = +(el.dataset.dec || 0), pre = el.dataset.prefix || '', suf = el.dataset.suffix || '', dur = 2400, t0 = performance.now()

      const fmt = (v) => pre + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString()) + suf

      const tick = (t) => {

        const p = Math.min((t - t0) / dur, 1), v = to * (1 - Math.pow(1 - p, 3))

        el.textContent = fmt(v)

        if (p < 1) requestAnimationFrame(tick)

      }

      requestAnimationFrame(tick)

    }), { threshold: 0.3 })

    $$('[data-count]').forEach((el) => cio.observe(el))

    cleanups.push(() => cio.disconnect())



    // spotlight cards

    const onSpot = (e) => {

      const s = e.target.closest && e.target.closest('.spot')

      if (!s) return

      const r = s.getBoundingClientRect()

      s.style.setProperty('--mx', e.clientX - r.left + 'px')

      s.style.setProperty('--my', e.clientY - r.top + 'px')

    }

    document.addEventListener('mousemove', onSpot)

    cleanups.push(() => document.removeEventListener('mousemove', onSpot))



    // magnetic buttons

    $$('.magnetic').forEach((b) => {

      const mv = (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.15}px,${(e.clientY - r.top - r.height / 2) * 0.25}px)` }

      const lv = () => { b.style.transform = '' }

      b.addEventListener('mousemove', mv); b.addEventListener('mouseleave', lv)

      cleanups.push(() => { b.removeEventListener('mousemove', mv); b.removeEventListener('mouseleave', lv) })

    })



    return () => cleanups.forEach((fn) => fn())

  }, [])



  return (

    <>

      <div id="progress" />

      <SiteHeader overlay />

      <main id="top">

        <Hero />

        <Marquee />

        <Stats />

        <Templates />

        <Features />

        <HowItWorks />

        <Dashboard />

        <Gallery />

        <Founder />

        <Reviews />

        <Pricing />

        <Faq />

        <FinalCta />

        <Newsletter />

      </main>

      <Footer />

    </>

  )

}

