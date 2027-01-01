'use client'

import { useEffect, useRef } from 'react'
import { SiteHeader } from '@/components/layout/Chrome'
import Footer from '@/components/layout/Footer'
import JoinBar from '@/features/marketing/components/JoinBar'
import { countDownload, openResource } from '@/features/marketing/api'
import { getVisitor, setVisitor } from '@/features/marketing/components/ResourceForm'
import fonts from './BookMockup.module.css'

const RESOURCE = '3d-book-mockup'

/** What the tool (public/tools/book-mockup/mockup.js) asks of the website. A failed lead or count stops the download. */
const site = {
  known: () => Boolean(getVisitor().mockupPass),
  visitor: getVisitor,
  lead: async ({ name, email, ...answers }) => {
    const { pass } = await openResource(RESOURCE, { name, email, ...answers })
    setVisitor({ name, email, mockupPass: pass })
    site.pass = pass
  },
  count: async (book) => {
    try { await countDownload(RESOURCE, site.pass ?? getVisitor().mockupPass, book) } catch (e) {
      if (e.status === 401) { setVisitor({ mockupPass: '' }); site.pass = undefined }
      throw e
    }
  },
}

/** Paul's 3D Book Mockup Maker on its own page. It draws itself into the div, in a style of its own. */
export default function BookMockup() {
  const box = useRef(null)
  useEffect(() => {
    if (box.current.shadowRoot) return
    window.AA_MOCKUP = site
    document.body.append(Object.assign(document.createElement('script'), { src: '/tools/book-mockup/mockup.js?v=1.7' }))
  }, [])
  return (
    <div className={`min-h-screen bg-[#FFF9F1] text-ink ${fonts.page}`}>
      <SiteHeader />
      <main className="min-h-screen pt-16 md:pt-[72px]"><div id="aa-book-mockup" ref={box} /></main>
      <JoinBar />
      <Footer />
    </div>
  )
}
