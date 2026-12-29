'use client'

import { Body, CtaButton, DemoLink, Hl, PageHero, Title } from '@/components/brand/Brand'
import Footer from '@/components/layout/Footer'
import { SiteHeader } from '@/components/layout/Chrome'
import BarcodeMaker from '@/components/tools/BarcodeMaker'
import useReveal from '@/hooks/useReveal'

/** A free tool for every author, without an account. Nothing they type leaves the browser. */
export default function IsbnBarcode() {
  useReveal()
  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <SiteHeader />
      <main>
        <PageHero eyebrow="Free for authors" title={<>A barcode for <br /><Hl>your back cover.</Hl></>} className="sm:pb-10 md:pb-12 md:pt-36">
          <Body className="mx-auto mt-4 max-w-xl text-balance md:text-[19px]">Type your ISBN and download a barcode that is ready to print. It’s free, and you don’t need an account.</Body>
        </PageHero>
        <section className="px-4 pb-14 sm:px-5 md:pb-24">
          <div className="mx-auto max-w-6xl"><BarcodeMaker /></div>
        </section>
        <section className="bg-[#F2EADD] px-5 py-14 text-center md:py-20">
          <Title className="mx-auto max-w-4xl">Your book has a barcode. <br /><Hl>Now give it a home.</Hl></Title>
          <Body className="mx-auto mt-4 max-w-xl text-balance md:text-[19px]">One website for your book, your story and your readers.</Body>
          <div className="mt-7 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-6"><CtaButton /><DemoLink /></div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
