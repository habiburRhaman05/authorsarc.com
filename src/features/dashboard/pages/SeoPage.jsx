'use client'

import { CheckCircle2, Circle, Globe } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Card, PageHeader, Section, TwoCol } from '@/components/dashboard/kit'
import { SiteField, SiteGate, useSite } from '@/features/dashboard/components/site'

const cut = (s, n) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s)

function GooglePreview({ host }) {
  const { vals } = useSite()
  const title = vals['Meta Title'] || vals['Author Name'] || 'Your page title'
  const desc = vals['Meta Description'] || vals['Author Bio Short'] || 'Your page description appears here in Google results.'
  return (
    <Card className="p-5">
      <p className="mb-3 text-xs font-semibold text-muted-foreground">Google preview</p>
      <div className="flex items-center gap-2.5">
        <span className="grid size-7 place-items-center overflow-hidden rounded-full bg-[#F1F3F4] ring-1 ring-black/5">
          {vals['Site Favicon Url'] ? <img src={vals['Site Favicon Url']} alt="" className="size-4 object-contain" /> : <Globe className="size-3.5 text-[#5f6368]" />}
        </span>
        <span className="min-w-0 leading-tight"><span className="block truncate text-[13px] text-[#202124]">{vals['Author Name'] || 'Your site'}</span><span className="block truncate text-xs text-[#4d5156]">https://{host}</span></span>
      </div>
      <p className="mt-2 font-[arial,sans-serif] text-[19px] leading-snug text-[#1a0dab]">{cut(title, 60)}</p>
      <p className="mt-1 font-[arial,sans-serif] text-[13px] leading-[1.55] text-[#4d5156]">{cut(desc, 160)}</p>
    </Card>
  )
}

function SharePreview({ host }) {
  const { vals } = useSite()
  const img = vals['Og Image Url'] || vals['Book Cover Url']
  return (
    <Card className="overflow-hidden">
      <p className="px-5 pb-3 pt-5 text-xs font-semibold text-muted-foreground">When shared on Facebook, WhatsApp, X…</p>
      <div className="mx-5 mb-5 overflow-hidden rounded-xl border border-[#dadde1]">
        <div className="aspect-[1.91/1] bg-[#F6F1E8]">{img ? <img src={img} alt="" className="size-full object-cover" /> : <span className="grid size-full place-items-center text-xs text-muted-foreground">No share image yet</span>}</div>
        <div className="bg-[#F0F2F5] px-3 py-2.5">
          <p className="truncate text-[11px] uppercase text-[#65676B]">{host}</p>
          <p className="truncate text-[15px] font-semibold text-[#050505]">{vals['Og Title'] || vals['Meta Title'] || vals['Author Name'] || 'Your share title'}</p>
          <p className="line-clamp-1 text-[13px] text-[#65676B]">{vals['Og Description'] || vals['Meta Description'] || 'Your share description'}</p>
        </div>
      </div>
    </Card>
  )
}

function Checklist() {
  const { vals } = useSite()
  const t = (vals['Meta Title'] || '').length
  const d = (vals['Meta Description'] || '').length
  const items = [
    [t >= 20 && t <= 60, 'Page title is 20–60 characters'],
    [d >= 70 && d <= 160, 'Description is 70–160 characters'],
    [Boolean(vals['Og Image Url'] || vals['Book Cover Url']), 'Share image is set'],
    [Boolean(vals['Site Favicon Url']), 'Browser icon is set'],
  ]
  const done = items.filter(([ok]) => ok).length
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between"><p className="text-sm font-semibold">SEO checklist</p><span className="text-xs font-semibold tabular-nums text-muted-foreground">{done}/{items.length}</span></div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#F1EADF]"><div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${(done / items.length) * 100}%` }} /></div>
      <ul className="mt-4 space-y-2.5">
        {items.map(([ok, label]) => (
          <li key={label} className={cn('flex items-center gap-2 text-[13px]', ok ? 'text-ink' : 'text-muted-foreground')}>
            {ok ? <CheckCircle2 className="size-4 text-emerald-600" /> : <Circle className="size-4 text-[#D9CBB4]" />}{label}
          </li>
        ))}
      </ul>
    </Card>
  )
}

export default function SeoPage({ data }) {
  const host = data.domain?.name || (data.site.previewUrl ? new URL(data.site.previewUrl).host : 'yoursite.com')
  return (
    <>
      <PageHeader title="SEO & sharing" desc="How your site looks in Google and when someone shares it." />
      <SiteGate>
        <TwoCol aside={<><GooglePreview host={host} /><SharePreview host={host} /><Checklist /></>}>
          <Section title="Search results" desc="What Google shows for your site.">
            <div className="space-y-5"><SiteField label="Meta Title" /><SiteField label="Meta Description" /></div>
          </Section>
          <Section title="Social sharing" desc="The card people see when your link is posted.">
            <div className="space-y-5"><SiteField label="Og Title" /><SiteField label="Og Description" /><SiteField label="Og Image Url" /></div>
          </Section>
          <Section title="Browser icon" desc="The little picture in the browser tab and bookmarks.">
            <SiteField label="Site Favicon Url" />
          </Section>
        </TwoCol>
      </SiteGate>
    </>
  )
}
