'use client'

import { useState } from 'react'
import { ArrowUpRight, BookOpen, ExternalLink, Globe, Monitor, PenLine, RefreshCw, Search, Smartphone, UserRound } from 'lucide-react'
import { cn } from '@/lib/utils'
import DomainConnect from '@/features/dashboard/components/DomainConnect'
import { Badge, Btn, Card, PageHeader, ScaledFrame, Section, SubTabs, Tip, TwoCol } from '@/components/dashboard/kit'
import { BuildingNote, SiteField, SiteGate, useSite } from '@/features/dashboard/components/site'

const TABS = [['preview', 'Preview'], ['brand', 'Logo & brand'], ['legal', 'Legal pages'], ['domain', 'Domain']]

function Preview({ data, goTo }) {
  const site = useSite()
  const [device, setDevice] = useState('desktop')
  const [key, setKey] = useState(0)
  const url = data.site.previewUrl
  if (!data.site.ready) return <BuildingNote />
  return (
    <TwoCol aside={<>
      <Card className="p-5">
        <p className="text-sm font-semibold">Your website</p>
        <dl className="mt-4 space-y-3 text-[13px]">
          <div className="flex items-center justify-between gap-3"><dt className="text-muted-foreground">Status</dt><dd><Badge tone="green"><span className="size-1.5 rounded-full bg-emerald-500" />Live</Badge></dd></div>
          <div className="flex items-center justify-between gap-3"><dt className="text-muted-foreground">Design</dt><dd className="font-medium capitalize">{data.profile.style || '–'}</dd></div>
          <div className="flex items-center justify-between gap-3"><dt className="text-muted-foreground">Address</dt><dd className="truncate font-medium">{data.domain?.name || 'AuthorsARC address'}</dd></div>
        </dl>
        {url && <a href={url} target="_blank" rel="noreferrer" className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-white hover:bg-ink2">Open website<ExternalLink className="size-4" /></a>}
      </Card>
      <Card className="p-2">
        <p className="px-3 pb-1 pt-3 text-xs font-semibold text-muted-foreground">Edit what’s on the site</p>
        {[[UserRound, 'Author profile', 'Name, bio, photo, socials', 'author'], [BookOpen, 'Featured book page', 'Title, blurb, quote, praise', 'books:featured'], [Search, 'SEO & sharing', 'Google and share previews', 'seo'], [PenLine, 'Logo & brand', 'Logo, sizes', 'website:brand']].map(([Icon, t, d, to]) => (
          <button key={to} type="button" onClick={() => goTo(...to.split(':'))} className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-paper">
            <span className="grid size-9 place-items-center rounded-lg bg-[#F6F1E8] text-primary"><Icon className="size-4" /></span>
            <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{t}</span><span className="block truncate text-xs text-muted-foreground">{d}</span></span>
            <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:text-primary" />
          </button>
        ))}
      </Card>
    </>}>
      <Card className="overflow-hidden">
        <div className="flex items-center gap-3 border-b border-sand bg-[#FBF8F2] px-4 py-2.5">
          <span className="flex gap-1.5"><span className="size-2.5 rounded-full bg-[#F26B5B]" /><span className="size-2.5 rounded-full bg-[#F5BE4F]" /><span className="size-2.5 rounded-full bg-[#5CC46F]" /></span>
          <span className="min-w-0 flex-1 truncate rounded-full bg-white px-3 py-1 text-center text-xs text-muted-foreground ring-1 ring-sand">{data.domain?.name || (url ? new URL(url).host : '')}</span>
          <div className="flex rounded-full bg-white p-0.5 ring-1 ring-sand">
            {[['desktop', Monitor], ['mobile', Smartphone]].map(([d, Icon]) => (
              <button key={d} type="button" aria-label={`${d} view`} aria-pressed={device === d} onClick={() => setDevice(d)} className={cn('grid size-7 place-items-center rounded-full transition', device === d ? 'bg-ink text-white' : 'text-muted-foreground hover:text-ink')}><Icon className="size-3.5" /></button>
            ))}
          </div>
          <Btn size="icon-sm" variant="ghost" onClick={() => setKey((k) => k + 1)} aria-label="Reload preview"><RefreshCw className="size-3.5" /></Btn>
        </div>
        <div className={cn('flex justify-center bg-[#EFE9DF]', device === 'mobile' && 'py-6')}>
          {url
            ? device === 'mobile'
              ? <iframe key={`${key}-${site?.version ?? 0}`} src={url} title="Your website" className="h-[720px] w-[390px] max-w-full rounded-[28px] bg-white shadow-xl ring-8 ring-ink" />
              : <ScaledFrame frameKey={`${key}-${site?.version ?? 0}`} src={url} title="Your website" interactive className="h-[calc(100vh-280px)] min-h-[520px] w-full" />
            : <p className="p-16 text-sm text-muted-foreground">Your preview link appears here once the site is ready.</p>}
        </div>
      </Card>
    </TwoCol>
  )
}

function Domain({ data, reload }) {
  const [open, setOpen] = useState(false)
  const d = data.domain
  return (
    <TwoCol aside={<Tip icon={Globe} title="How long does it take?"><p>After you add the DNS records at your domain provider, it usually connects within an hour. Some providers take up to 24 hours.</p></Tip>}>
      <Section title="Custom domain" desc="Use your own address, like janeausten.com.">
        {d?.name ? (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sand bg-[#FBF8F2] p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-white text-primary ring-1 ring-sand"><Globe className="size-5" /></span>
              <div><p className="font-semibold">{d.name}</p><p className="text-xs text-muted-foreground">{d.status === 'connected' ? 'Your site is live on this address.' : 'Waiting for DNS records. We connect it as soon as they are in place.'}</p></div>
            </div>
            <Badge tone={d.status === 'connected' ? 'green' : 'amber'}>{d.status === 'connected' ? 'Connected' : 'Connecting'}</Badge>
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-sand p-8 text-center">
            <Globe className="mx-auto size-7 text-primary" />
            <p className="mt-3 font-serif text-xl">No custom domain yet</p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">Your site lives on an AuthorsARC address. Connect a domain you own in a few minutes.</p>
          </div>
        )}
        <Btn variant="primary" icon={Globe} className="mt-5" onClick={() => setOpen(true)}>{d?.name ? 'Manage domain' : 'Connect a domain'}</Btn>
        {open && <DomainConnect domain={d} onClose={() => setOpen(false)} onSaved={reload} />}
      </Section>
    </TwoCol>
  )
}

export default function WebsitePage({ data, reload, goTo, sub, setSub }) {
  const tab = TABS.some((t) => t[0] === sub) ? sub : 'preview'
  return (
    <>
      <PageHeader title="Website" desc="See your site, set your logo, legal text and domain.">
        <SubTabs items={TABS} value={tab} onChange={setSub} />
      </PageHeader>
      {tab === 'preview' && <Preview data={data} goTo={goTo} />}
      {tab === 'brand' && (
        <SiteGate>
          <TwoCol aside={<Tip icon={PenLine} title="No logo? No problem"><p>Without a logo, your name is shown in the menu bar in the template’s font. Use “Name size” to adjust it.</p><p>A new logo also becomes your browser icon until you set one in SEO.</p></Tip>}>
            <Section title="Logo" desc="Shown at the top of every page."><SiteField label="Site Logo Url" /></Section>
            <Section title="Size" desc="Fine-tune how the logo or your name sits in the menu bar.">
              <div className="grid gap-4 md:grid-cols-3"><SiteField label="Logo Height" /><SiteField label="Logo Width" /><SiteField label="Logo Font Size" /></div>
            </Section>
          </TwoCol>
        </SiteGate>
      )}
      {tab === 'legal' && (
        <SiteGate>
          <TwoCol aside={<Tip icon={PenLine} title="One text, two pages"><p>This text fills both your Privacy Policy and Terms pages. Paste everything at once; headings and line breaks are kept.</p><p>Leave it empty to use the template’s standard text.</p></Tip>}>
            <Section title="Privacy policy & terms" desc="Required by law in most countries when you collect emails."><SiteField label="Privacy Terms Text" /></Section>
          </TwoCol>
        </SiteGate>
      )}
      {tab === 'domain' && <Domain data={data} reload={reload} />}
    </>
  )
}
