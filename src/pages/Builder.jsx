import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  ArrowRight, BookOpen, Check, Monitor, Smartphone, Tablet,
} from 'lucide-react'
import { GsFooter, SiteHeader } from '@/components/getstarted/Chrome'
import { D, styleOptions } from '@/data'

const templates = styleOptions.map((style) => ({
  id: style.id,
  name: style.name,
  demo: style.demo || D.find((d) => d.style === style.name)?.demo,
}))

const colorOptions = [
  { name: 'Parchment', background: '#F3E9D2', accent: '#7E432D', ink: '#1A1A18', button: '#7E432D' },
  { name: 'Bright & creative', background: '#FFFFFF', accent: '#E8553D', ink: '#222222', button: '#E8553D' },
  { name: 'Quiet neutral', background: '#FAFAF7', accent: '#77766E', ink: '#111111', button: '#333333' },
  { name: 'Forest', background: '#F3F6F2', accent: '#233F32', ink: '#0F1A14', button: '#233F32' },
  { name: 'Ember', background: '#161412', accent: '#B4623F', ink: '#F5EBDD', button: '#B4623F' },
]

const fontOptions = [
  { name: 'Bookish', value: 'Georgia, serif', description: 'Warm, classic serif' },
  { name: 'Clean', value: 'Arial, sans-serif', description: 'Simple and modern' },
  { name: 'Literary', value: 'Palatino Linotype, Book Antiqua, serif', description: 'Elegant editorial' },
]

function BuildingScreen() {
  const [progress, setProgress] = useState(8)

  useEffect(() => {
    const timers = [
      setTimeout(() => setProgress(28), 420),
      setTimeout(() => setProgress(51), 920),
      setTimeout(() => setProgress(76), 1470),
      setTimeout(() => setProgress(100), 2070),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  const message = progress < 28
    ? 'Finding your book details'
    : progress < 51
      ? 'Gathering your author profile'
      : progress < 76
        ? 'Designing your homepage'
        : 'Adding the finishing touches'

  return (
    <main className="grid min-h-screen place-items-center overflow-hidden bg-[#101a2b] px-6 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(210,80,69,.20),transparent_48%)]" />
      <section className="relative w-full max-w-lg text-center" aria-live="polite">
        <div className="mx-auto grid size-16 place-items-center rounded-2xl border border-white/15 bg-white/10 shadow-2xl">
          <BookOpen className="size-7 text-[#f08b81]" />
        </div>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[.25em] text-white/55">AuthorsARC website builder</p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl">Your story is taking shape.</h1>
        <p className="mt-4 text-sm text-white/65">{message}...</p>
        <div className="mt-9 h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-[#d25045] to-[#f08b81] transition-[width] duration-700 ease-out" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-3 flex justify-between text-xs text-white/45">
          <span>Building your preview</span><span>{progress}%</span>
        </div>
        <div className="mt-12 flex items-center justify-center gap-3" aria-hidden="true">
          {[0, 1, 2].map((dot) => <span key={dot} className="size-2 animate-pulse rounded-full bg-[#f08b81]" style={{ animationDelay: `${dot * 180}ms` }} />)}
        </div>
      </section>
    </main>
  )
}

function TemplateThumb({ template, active, onClick }) {
  const previewRef = useRef(null)
  const [scale, setScale] = useState(0.1)

  useEffect(() => {
    const preview = previewRef.current
    if (!preview) return undefined

    const resizeObserver = new ResizeObserver(() => setScale(preview.clientWidth / 1440))
    resizeObserver.observe(preview)
    setScale(preview.clientWidth / 1440)
    return () => resizeObserver.disconnect()
  }, [])

  return (
    <div     className={`group overflow-hidden rounded-xl border-2 bg-white transition hover:-translate-y-0.5 hover:shadow-md ${active ? 'border-rust ring-2 ring-rust/10' : 'border-stone-200'}`}>
      <div ref={previewRef} className="relative aspect-[1.24/1] overflow-hidden bg-stone-100">
        <iframe
          src={template.demo}
          title={`${template.name} template thumbnail`}
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 max-w-none origin-top-left border-0"
          style={{ width: 1440, height: 1160, transform: `scale(${scale})` }}
        />
        <button
          type="button"
          onClick={onClick}
          aria-pressed={active}
          aria-label={`Choose ${template.name} template`}
          className="absolute inset-0 z-10 h-full w-full bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-rust"
        />
      </div>
      <div className="flex items-center justify-between px-2.5 py-2">
        <span className="text-[11px] font-medium text-stone-800">{template.name}</span>
        {active && <Check className="size-3.5 text-rust" />}
      </div>
    </div>
  )
}

export default function Builder() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [ready, setReady] = useState(false)
  const [tab, setTab] = useState('Theme')
  const [selectedTemplate, setSelectedTemplate] = useState(0)
  const [selectedColor, setSelectedColor] = useState(null)
  const [selectedFont, setSelectedFont] = useState(null)
  const [device, setDevice] = useState('Desktop')

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 2750)
    return () => clearTimeout(timer)
  }, [])

  if (!ready) return <BuildingScreen />

  const template = templates[selectedTemplate]
  const isbn = searchParams.get('isbn') || ''
  const instagram = (searchParams.get('instagram') || '').replace(/^@/, '')
  const startSetup = () => {
    const params = new URLSearchParams()
    if (isbn) params.set('isbn', isbn)
    if (instagram) params.set('instagram', instagram)
    navigate(`/get-started${params.toString() ? `?${params.toString()}` : ''}`)
  }

  return (
    <>
      <SiteHeader shadow={false} />
      <main className="min-h-screen bg-[#f7f7f8] pt-[88px] text-[#202124]">
      <div className="flex min-h-[calc(100vh-88px)] flex-col lg:flex-row">
        <aside className="flex w-full shrink-0 flex-col border-b border-stone-200 bg-white lg:sticky lg:top-[88px] lg:h-[calc(100vh-88px)] lg:w-[360px] lg:overflow-hidden lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between px-5 pb-4 pt-5">
            <div>
              <h1 className="text-lg font-semibold">Customize your design</h1>
              <p className="mt-1 text-xs text-stone-500">Choose a look for your author website</p>
            </div>
            <Link to="/" aria-label="Close builder" className="rounded-lg p-2 text-stone-500 hover:bg-stone-100">×</Link>
          </div>

          <div className="flex border-b border-stone-200 px-5" role="tablist" aria-label="Design options">
            {['Theme', 'Colors', 'Fonts'].map((name) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={tab === name}
                onClick={() => setTab(name)}
                className={`border-b-2 px-4 py-3 text-sm transition ${tab === name ? 'border-indigo-500 font-medium text-ink' : 'border-transparent text-stone-500 hover:text-stone-800'}`}
              >
                {name}
              </button>
            ))}
          </div>

          <div className="min-h-[250px] flex-1 overflow-y-auto p-5">
            {tab === 'Theme' && (
              <div className="grid grid-cols-2 gap-3">
                {templates.map((item, index) => (
                  <TemplateThumb key={item.name} template={item} active={selectedTemplate === index} onClick={() => setSelectedTemplate(index)} />
                ))}
              </div>
            )}

            {tab === 'Colors' && (
              <div>
                <p className="mb-4 text-sm font-medium">Choose a color palette</p>
                <div className="space-y-2">
                  {colorOptions.map((option, index) => (
                    <button
                      key={option.name}
                      type="button"
                      aria-pressed={selectedColor === index}
                      onClick={() => setSelectedColor(index)}
                      className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left ${selectedColor === index ? 'border-indigo-500 bg-indigo-50/50' : 'border-stone-200 hover:bg-stone-50'}`}
                    >
                      <span className="flex overflow-hidden rounded-full border border-black/10">
                        {[option.background, option.accent, option.button].map((color) => <i key={color} className="size-6" style={{ backgroundColor: color }} />)}
                      </span>
                      <span className="flex-1 text-sm font-medium">{option.name}</span>
                      {selectedColor === index && <Check className="size-4 text-indigo-600" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {tab === 'Fonts' && (
              <div>
                <p className="mb-4 text-sm font-medium">Choose your typography</p>
                <div className="space-y-2">
                  {fontOptions.map((option, index) => (
                    <button
                      key={option.name}
                      type="button"
                      aria-pressed={selectedFont === index}
                      onClick={() => setSelectedFont(index)}
                      className={`flex w-full items-center justify-between rounded-xl border p-4 text-left ${selectedFont === index ? 'border-indigo-500 bg-indigo-50/50' : 'border-stone-200 hover:bg-stone-50'}`}
                    >
                      <span>
                        <span className="block text-lg" style={{ fontFamily: option.value }}>{option.name}</span>
                        <span className="mt-1 block text-xs text-stone-500">{option.description}</span>
                      </span>
                      {selectedFont === index && <Check className="size-4 text-indigo-600" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-stone-200 bg-white p-4">
            <p className="max-w-[155px] text-xs leading-relaxed text-stone-500">More colors, fonts, and layouts can be changed later.</p>
            <button type="button" onClick={startSetup} className="flex shrink-0 items-center gap-2 rounded-lg bg-[#202428] px-4 py-3 text-sm font-semibold text-white transition hover:bg-black">
              Finish Setup <ArrowRight className="size-4" />
            </button>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col items-center bg-[#f7f7f8] px-3 py-5 sm:px-6 lg:px-10" aria-label="Website preview">
          <div className="mb-5 flex items-center gap-1 rounded-lg bg-stone-200 p-1" aria-label="Preview device">
            {[
              ['Desktop', Monitor],
              ['Tablet', Tablet],
              ['Mobile', Smartphone],
            ].map(([label, Icon]) => (
              <button
                key={label}
                type="button"
                onClick={() => setDevice(label)}
                aria-pressed={device === label}
                className={`flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium transition ${device === label ? 'bg-white text-ink shadow-sm' : 'text-stone-600 hover:text-stone-900'}`}
              >
                <Icon className="size-3.5" />{label}
              </button>
            ))}
          </div>

          <div className={`w-full overflow-hidden rounded-xl border border-stone-200 bg-white shadow-[0_16px_50px_-24px_rgba(0,0,0,.35)] transition-all duration-300 ${device === 'Mobile' ? 'max-w-[390px]' : device === 'Tablet' ? 'max-w-[768px]' : 'max-w-[1040px]'}`}>
            <iframe
              key={template.demo}
              src={template.demo}
              title={`${template.name} AuthorsARC template preview`}
              loading="eager"
              className={`block w-full border-0 bg-white ${device === 'Mobile' ? 'h-[820px]' : 'h-[1000px]'}`}
            />
          </div>
          <a href={template.demo} target="_blank" rel="noopener noreferrer" className="mt-4 text-xs font-medium text-stone-600 underline decoration-stone-300 underline-offset-4 hover:text-ink">
            Open {template.name} template in a new tab
          </a>
          <p className="mt-2 text-center text-xs text-stone-500">Previewing the live homepage template. Your ISBN is saved for setup.</p>
        </section>
      </div>
      </main>
      <GsFooter />
    </>
  )
}
