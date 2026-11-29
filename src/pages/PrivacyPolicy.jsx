import { Link } from 'react-router-dom'
import { LockKeyhole, ShieldCheck } from 'lucide-react'
import { GsFooter, GsHeader } from '@/components/getstarted/Chrome'

const SECTIONS = [
  {
    title: 'What information the forms ask for',
    paragraphs: [
      'The Get Started form may ask for your name, email address, phone number, author biography, website and social links, and details about your books. It also lets you optionally choose or upload author and book images. The Contact form asks for your name, email address, an optional phone number, a topic, and your message.',
      'The preview login page includes email and password fields for demonstration only. It does not provide account access.',
    ],
  },
  {
    title: 'How information is handled in this preview',
    paragraphs: [
      'These forms are frontend demonstrations. Their submit actions show a sample confirmation but do not send your entries to an AuthorsARC server or a support inbox.',
      'The Get Started flow saves text fields as a draft in your browser’s local storage so you can continue later. The draft stays on that browser and device until you submit the demo form or clear the site’s local storage. Uploaded images are not included in that saved draft.',
      'Login details are not transmitted or saved by this preview. Please do not enter real passwords or sensitive personal information.',
    ],
  },
  {
    title: 'Third-party content',
    paragraphs: [
      'Some pages display externally hosted assets or live website-template previews. When your browser requests those resources, the relevant provider may receive technical information such as your IP address, browser, and request time. Embedded websites may use their own cookies or storage and have their own privacy notices.',
    ],
  },
  {
    title: 'Cookies and local storage',
    paragraphs: [
      'The current frontend does not configure advertising or analytics cookies. It uses browser local storage only to keep the Get Started text draft described above. Your browser settings let you inspect or clear this data.',
    ],
  },
  {
    title: 'Retention and your choices',
    paragraphs: [
      'Because this preview does not transmit form entries to an AuthorsARC backend, it does not retain those entries on an AuthorsARC server. You can remove a saved draft by submitting the demo form or clearing this site’s local storage in your browser settings.',
      'If you have questions about this preview, contact plottwist@authorsarc.com. Since the production service and its data systems are not described here, please do not use this draft as a final notice for a live service.',
    ],
  },
  {
    title: 'Updates to this notice',
    paragraphs: [
      'This draft describes the current website preview and may change as the product is built. Before collecting information through a live service, AuthorsARC should update this notice to reflect its actual systems, providers, retention periods, and applicable legal requirements.',
    ],
  },
]

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-foreground">
      <GsHeader />

      <section className="relative overflow-hidden px-6 pb-12 pt-36 text-center md:pb-16 md:pt-44">
        <div className="pointer-events-none absolute -left-32 -top-24 size-[420px] rounded-full bg-rust/10 blur-[120px]" />
        <div className="relative mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-sand bg-white px-3.5 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm">
            <ShieldCheck className="size-3.5 text-primary" /> Your privacy matters
          </span>
          <h1 className="mt-5 font-serif text-5xl tracking-tight md:text-6xl">Privacy <span className="text-primary">policy</span></h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            A straightforward explanation of how information is handled on the current AuthorsARC website preview.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-4xl px-6 pb-24">
        <div className="mb-8 flex items-start gap-4 rounded-3xl border border-rust/20 bg-rust/[0.04] p-5 sm:p-6">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-rust"><LockKeyhole className="size-5" /></span>
          <div>
            <p className="font-semibold text-ink">Preview draft · Last updated November 29, 2026</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              This notice describes the current frontend demo, not a fully launched service. Please don’t submit real or sensitive information through the preview forms.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {SECTIONS.map((section, index) => (
            <section key={section.title} className="rounded-3xl border border-sand bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-start gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-primary">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h2 className="font-serif text-2xl tracking-tight">{section.title}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-3 text-sm leading-7 text-muted-foreground">{paragraph}</p>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Want to reach us? <Link to="/contact" className="font-semibold text-primary hover:underline">Contact AuthorsARC</Link>.
        </p>
      </main>

      <GsFooter />
    </div>
  )
}
