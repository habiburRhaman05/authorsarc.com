'use client'

import { useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { AriaNote, Body, Eyebrow, Hl, Title } from '@/components/brand/Brand'
import { InkFill } from '@/components/brand/ButtonEffects'
import { SiteHeader } from '@/components/layout/Chrome'
import Footer from '@/components/layout/Footer'
import JoinBar from '@/features/marketing/components/JoinBar'
import useReveal from '@/hooks/useReveal'
import { templateUrl } from '@/features/marketing/api'
import ResourceButton from '@/features/marketing/components/ResourceForm'

/* /6x9temp: this address is printed inside the template itself, so it must never change.
   The file comes from the backend (src/modules/resources); it is not in the public folder. */

const INK = '#191A22', CORAL = '#F05B45'
const Line = ({ y, x = 18, w = 64, on }) => <rect x={x} y={y} width={w} height="3.5" rx="1.75" fill={INK} opacity={on ? 0.75 : 0.16} />

/* What the page looks like at each step (drawn on a 100 × 150 sheet, the same 6 × 9 shape as the real one). */
const SCENES = {
  copy: <>
    <text x="50" y="52" textAnchor="middle" className="font-serif" fontSize="17" fontWeight="600" fill={INK}>Your</text>
    <text x="50" y="71" textAnchor="middle" className="font-serif" fontSize="17" fontWeight="600" fill={INK}>Title</text>
    <rect x="38" y="82" width="24" height="2" fill={CORAL} /><Line y={96} x={32} w={36} />
  </>,
  write: <>
    {[24, 34, 44, 54].map((y) => <Line key={y} y={y} on />)}<Line y={64} w={34} on />
    <rect className="motion-safe:animate-pulse" x="56" y="59" width="2.5" height="13" rx="1" fill={CORAL} />
    {[78, 88, 98].map((y) => <Line key={y} y={y} />)}<Line y={108} w={40} />
  </>,
  contents: <>
    <text x="18" y="35" className="font-serif" fontSize="14.5" fontWeight="600" fill={CORAL}>Contents</text>
    {[50, 66, 82, 98].map((y, i) => <g key={y}><Line y={y} w={[30, 24, 34, 20][i]} on /><path d={`M${[53, 47, 57, 43][i]} ${y + 2.5}H74`} stroke={INK} strokeOpacity=".4" strokeWidth="1.5" strokeDasharray="1.5 3" /><Line y={y} x={77} w={5} on /></g>)}
  </>,
  clear: <>
    <Line y={26} on /><Line y={36} w={52} on />
    {[52, 64, 76].map((y, i) => <g key={y}><Line y={y} w={[64, 58, 40][i]} /><path d={`M14 ${y + 3}L${[86, 80, 62][i]} ${y}`} stroke={CORAL} strokeWidth="2.2" strokeLinecap="round" /></g>)}
    <Line y={94} on /><Line y={104} w={44} on />
  </>,
  proof: <>
    <rect x="12" y="0" width="1.5" height="150" fill="#fff" opacity=".45" />
    <text x="54" y="42" textAnchor="middle" className="font-serif" fontSize="17" fontWeight="600" fill="#fff">Your</text>
    <text x="54" y="61" textAnchor="middle" className="font-serif" fontSize="17" fontWeight="600" fill="#fff">Title</text>
    <circle cx="54" cy="94" r="14" fill="#fff" /><path d="M47.5 94.5l4.5 4.5 9-10" fill="none" stroke={CORAL} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </>,
}

const STEPS = [
  ['copy', 'Save a copy first', 'In Word, choose Save As and name it after your book. The original stays clean for next time.'],
  ['write', 'Put your words in', 'Replace the sample text with yours. Copying from another document? Use “Paste as plain text”.'],
  ['contents', 'Use the heading styles', 'Give chapter titles the heading styles in the file, then update the table of contents. Word fills it in.'],
  ['clear', 'Clear what you don’t need', 'Delete the instructions and sample pages. Read the copyright page closely and make every line your own.'],
  ['proof', 'Check it before you print', 'Look through your publishing platform’s previewer, then order a proof copy.'],
]

/** One step as a page of the book; its number is the page number. */
function StepPage({ scene, number }) {
  const cover = scene === 'proof'
  return (
    <svg viewBox="-6 -4 116 162" aria-hidden="true" className="block h-auto w-full overflow-visible transition-transform duration-300 motion-safe:group-hover:-translate-y-1">
      {scene === 'copy' && <rect width="100" height="150" rx="2" fill="#fff" stroke={INK} strokeOpacity=".12" transform="rotate(5 50 150)" />}
      <rect width="100" height="150" rx="2" fill={cover ? CORAL : '#fff'} style={{ filter: 'drop-shadow(0 7px 9px rgba(25,26,34,.15))' }} />
      {SCENES[scene]}
      <text x={cover ? 54 : 50} y="138" textAnchor="middle" className="font-serif" fontSize="21" fontWeight="700" fill={cover ? '#fff' : CORAL}>{number}</text>
    </svg>
  )
}

/** Button, then the form, then a thank-you with the download link. The link works for an hour. */
function GetTemplate() {
  const [ready, setReady] = useState(null)
  return (
    <ResourceButton resource="6x9-template" label="Download the free template" title="Get your free template" text="Tell us your name and email, and the template is yours." button="Get the template"
      className="mt-7" onOpen={(pass, name) => setReady({ url: templateUrl(pass), name })}>
      {ready && (
        <div role="status">
          <h2 className="pr-10 font-serif text-[25px] font-semibold leading-tight sm:text-[28px]">Thank you, {ready.name}!</h2>
          <p className="mt-2 text-[16px] leading-[1.55] text-ink/75">Your 6×9 book template is ready. Happy writing.</p>
          <a href={ready.url} className="btn-ink mt-5 w-full font-serif text-[16px] font-semibold"><InkFill icon={ArrowDown}>Download the template</InkFill></a>
          <p className="mt-3 text-[13.5px] text-ink/70">Word document (.docx)</p>
        </div>
      )}
    </ResourceButton>
  )
}

/** The template's own page, to scale: 40 units are one inch (6 × 9 in; margins 0.75 top and bottom, 0.5 outside, 0.88 at the spine). */
function Spread() {
  const lines = (x, from, to, width) => Array.from({ length: Math.floor((to - from) / 15) + 1 }, (_, i) => (
    <rect key={i} x={x} y={from + i * 15} width={i % 6 === 5 ? width * 0.6 : width} height="4" rx="2" fill="#191A22" opacity=".16" />
  ))
  return (
    <svg viewBox="0 0 540 424" className="block h-auto w-full overflow-visible" role="img" aria-label="Two facing pages of the template, each 6 by 9 inches, with the margins marked">
      <g style={{ filter: 'drop-shadow(0 18px 22px rgba(25,26,34,.16))' }}>
        <rect x="48" y="4" width="240" height="360" rx="3" fill="#fff" />
        <rect x="288" y="4" width="240" height="360" rx="3" fill="#fff" />
      </g>
      <path d="M288 4v360" stroke="#191A22" strokeOpacity=".18" />
      <g fill="none" stroke="#F05B45" strokeWidth="1.5" strokeDasharray="5 4">
        <rect x="68" y="34" width="185" height="300" />
        <rect x="323" y="34" width="185" height="300" />
      </g>
      {lines(74, 46, 322, 173)}
      <text x="415.5" y="92" textAnchor="middle" className="font-serif" fontSize="21" fontWeight="600" fill="#191A22">Chapter 01</text>
      <text x="415.5" y="117" textAnchor="middle" className="font-serif" fontSize="17" fontStyle="italic" fill="#C9402B">your words here</text>
      {lines(329, 151, 322, 173)}
      <g fill="none" stroke="#191A22" strokeOpacity=".45">
        <path d="M34 4v360M28 4h12M28 364h12" />
        <path d="M288 384h240M288 378v12M528 378v12" />
      </g>
      <g className="font-serif" fontSize="19" fontWeight="600" fill="#191A22" textAnchor="middle">
        <text transform="translate(21 184) rotate(-90)">9 in</text>
        <text x="408" y="412">6 in</text>
      </g>
    </svg>
  )
}

export default function BookTemplate() {
  useReveal()
  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <SiteHeader />
      <main>
        <section className="bg-paper px-5 pb-12 pt-28 sm:pt-32 md:pb-20 md:pt-40">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
            <div>
              <Eyebrow>Free 6×9 book template</Eyebrow>
              <Title as="h1" className="mt-3">Your book’s pages, <Hl>already set up.</Hl></Title>
              <Body className="mt-5 max-w-xl">A Microsoft Word file for 6×9 inch print books, with the page size, margins, page numbers and table of contents in place. It’s for authors who format their own paperback or hardcover and would rather be writing.</Body>
              <GetTemplate />
            </div>
            <div className="mx-auto w-full max-w-[540px]"><Spread /></div>
          </div>
        </section>

        <section className="bg-[#F2EADD] px-5 py-14 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-20">
            <div>
              <Title className="md:text-[46px] lg:text-[50px]">How to use the template</Title>
              <ol className="mt-5 space-y-3.5 md:mt-7 md:space-y-4">
                {STEPS.map(([scene, title, text], i) => (
                  <li key={scene} className="reveal group grid grid-cols-[62px_1fr] items-center gap-x-4 sm:grid-cols-[72px_1fr] sm:gap-x-6">
                    <StepPage scene={scene} number={i + 1} />
                    <div>
                      <h3 className="font-serif text-[19px] font-semibold leading-tight text-ink sm:text-[22px]">{title}</h3>
                      <p className="mt-1 max-w-[30rem] text-[15.5px] leading-[1.45] text-ink/70 [text-wrap:pretty] sm:text-[16px]">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <aside className="self-start rounded-[24px] bg-white p-6 sm:p-8 lg:sticky lg:top-28">
              <h2 className="font-serif text-[24px] font-semibold leading-tight text-ink sm:text-[28px]">Please leave the margins and page size alone</h2>
              <p className="mt-3 text-[16px] leading-[1.55] text-ink/70 sm:text-[17px]">They are set for a 6×9 book. Changing them can shift your text, trim it in the wrong place, or get the file rejected by the printer.</p>
              <AriaNote className="mt-5" textClass="[text-wrap:balance]">Write whatever you like inside the lines. Just don’t move the lines.</AriaNote>
              <h3 className="mt-7 border-t border-ink/10 pt-6 font-serif text-[19px] font-semibold text-ink">Where it has been used</h3>
              <p className="mt-1.5 text-[16px] leading-[1.55] text-ink/70 sm:text-[17px]">Books made with this template have been printed through Amazon KDP and Lulu. Every platform sets its own rules and they change, so check the current ones before you submit.</p>
            </aside>
          </div>
        </section>
      </main>
      <JoinBar />
      <Footer />
    </div>
  )
}
