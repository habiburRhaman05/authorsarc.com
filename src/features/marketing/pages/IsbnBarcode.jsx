'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Body, CtaButton, DemoLink, Hl, PageHero, Title } from '@/components/brand/Brand'
import Footer from '@/components/layout/Footer'
import JoinBar from '@/features/marketing/components/JoinBar'
import { SiteHeader } from '@/components/layout/Chrome'
import BarcodeMaker from '@/components/tools/BarcodeMaker'
import useReveal from '@/hooks/useReveal'
import { countDownload } from '@/features/marketing/api'
import ResourceButton, { getVisitor, setVisitor } from '@/features/marketing/components/ResourceForm'

/** Anyone can type an ISBN. The barcode itself needs a name and email, once per browser; the server checks and counts every barcode that is downloaded. */
function Tool() {
  const [pass, setPass] = useState('')
  const [thanks, setThanks] = useState('')
  const counted = useRef('')
  useEffect(() => { setPass(getVisitor().barcodePass ?? '') }, [])
  const keep = (value) => { setVisitor({ barcodePass: value }); setPass(value) }
  const beforeDownload = async (svg) => {
    if (counted.current === svg) return // the same barcode in another format
    try { await countDownload('isbn-barcode', pass) } catch (e) { if (e.status === 401) keep(''); throw e }
    counted.current = svg
  }
  return (
    <BarcodeMaker beforeDownload={beforeDownload} note={thanks && `Thank you, ${thanks}! Your barcode is ready to download.`}
      unlock={!pass && (
        <ResourceButton resource="isbn-barcode" label="Get my barcode" title="Your barcode is ready" text="Tell us your name and email to see and download it." button="Show my barcode" icon={ArrowRight}
          onOpen={(value, name) => { setThanks(name); keep(value) }} />
      )} />
  )
}

/** A free tool for every author, without an account. The ISBN and price they type stay in the browser. */
export default function IsbnBarcode() {
  useReveal()
  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <SiteHeader />
      <main>
        <PageHero eyebrow="Free for authors" title={<>A barcode for <br /><Hl>your back cover.</Hl></>} className="sm:pb-10 md:pb-12 md:pt-36">
          <Body className="mx-auto mt-4 max-w-xl text-balance md:text-[19px]">Type your ISBN and download a barcode that is ready to print. It’s free for every author.</Body>
        </PageHero>
        <section className="px-4 pb-14 sm:px-5 md:pb-24">
          <div className="mx-auto max-w-6xl"><Tool /></div>
        </section>
        <section className="bg-[#F2EADD] px-5 py-14 text-center md:py-20">
          <Title className="mx-auto max-w-4xl">Your book has a barcode. <br /><Hl>Now give it a home.</Hl></Title>
          <Body className="mx-auto mt-4 max-w-xl text-balance md:text-[19px]">One website for your book, your story and your readers.</Body>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"><CtaButton /><DemoLink /></div>
        </section>
      </main>
      <JoinBar />
      <Footer />
    </div>
  )
}
