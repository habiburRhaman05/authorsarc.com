'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, BookOpen, Check, ChevronRight, ExternalLink, Inbox, Loader2, Lock, Mail, MessageSquare, MessageSquareQuote, Users } from 'lucide-react'
import { myConversations, myReviews } from '@/features/dashboard/api'
import { trialInfo } from '@/features/dashboard/lib/trial'
import { cn } from '@/lib/utils'
import { Avatar, Badge, Card, PageHeader, ScaledFrame, Skeleton, ago } from '@/components/dashboard/kit'
import { useSite } from '@/features/dashboard/components/site'

function Stat({ icon: Icon, label, value, note, onClick, accent }) {
  return (
    <button type="button" onClick={onClick} className="group rounded-2xl border border-sand bg-white p-4 text-left sm:p-5 shadow-[0_1px_2px_rgba(25,26,34,.04)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-20px_rgba(25,26,34,.4)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20">
      <div className="flex items-center justify-between">
        <span className={cn('grid size-9 place-items-center rounded-xl', accent ? 'bg-primary text-white' : 'bg-[#F6F1E8] text-primary')}><Icon className="size-[18px]" /></span>
        <ArrowRight className="size-4 -translate-x-1 text-muted-foreground opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
      </div>
      <div className="mt-3 font-serif text-[28px] leading-none tabular-nums text-ink sm:mt-4 sm:text-[32px]">{value ?? <Skeleton className="h-8 w-12" />}</div>
      <p className="mt-2 text-[13px] font-semibold text-ink">{label}</p>
      {note && <p className="mt-0.5 text-xs text-muted-foreground">{note}</p>}
    </button>
  )
}

function Checklist({ data, reviews, goTo, momentum }) {
  const site = useSite()
  const v = site?.vals ?? {}
  const ready = site?.status === 'ready'
  const items = [
    [ready && Boolean(v['Author Photo Url']), 'Add your author photo', 'author'],
    [ready && (v['Author Bio Long'] || '').length > 40, 'Write your full bio', 'author'],
    [data.books.length > 0, 'Add your books', 'books'],
    [reviews != null && reviews >= 3, 'Add at least 3 reviews', 'reviews'],
    [ready && Boolean(v['Meta Title'] && v['Meta Description']), 'Set your Google title and description', 'seo'],
    [ready && Object.keys(v).some((k) => k.startsWith('Social ') && v[k]), 'Add your social links', 'author:social'],
    [Boolean(data.domain?.name), 'Connect your own domain', 'website:domain'],
  ].filter(([, , to]) => momentum || (to !== 'reviews' && to !== 'seo')) // Reviews and SEO are Momentum features
  const done = items.filter(([ok]) => ok).length
  const pct = Math.round((done / items.length) * 100)
  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div><h2 className="text-[15px] font-semibold">Finish your website</h2><p className="mt-0.5 text-[13px] text-muted-foreground">{done === items.length ? 'Everything is set. Nicely done.' : `${items.length - done} small steps left to make it complete.`}</p></div>
        <div className="relative size-14 shrink-0">
          <svg viewBox="0 0 36 36" className="size-14 -rotate-90"><circle cx="18" cy="18" r="15.5" fill="none" stroke="#F1EADF" strokeWidth="3.5" /><circle cx="18" cy="18" r="15.5" fill="none" stroke="#F05B45" strokeWidth="3.5" strokeLinecap="round" strokeDasharray={`${(pct / 100) * 97.4} 97.4`} className="transition-all duration-700" /></svg>
          <span className="absolute inset-0 grid place-items-center text-xs font-bold tabular-nums">{pct}%</span>
        </div>
      </div>
      <ul className="mt-5 grid gap-1 md:grid-cols-2">
        {items.map(([ok, label, to]) => (
          <li key={label}>
            <button type="button" onClick={() => goTo(...to.split(':'))} className={cn('group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition hover:bg-[#FBF8F2]', ok && 'text-muted-foreground')}>
              <span className={cn('grid size-5 shrink-0 place-items-center rounded-full', ok ? 'bg-emerald-500 text-white' : 'border-2 border-[#E3D8C6]')}>{ok && <Check className="size-3" strokeWidth={3} />}</span>
              <span className={cn('flex-1', ok && 'line-through decoration-[#D9CBB4]')}>{label}</span>
              {!ok && <ChevronRight className="size-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />}
            </button>
          </li>
        ))}
      </ul>
    </Card>
  )
}

function RecentMessages({ list, goTo }) {
  return (
    <Card>
      <div className="flex items-center justify-between border-b border-sand/70 px-5 py-4 sm:px-6">
        <h2 className="text-[15px] font-semibold">Latest messages</h2>
        <button type="button" onClick={() => goTo('inbox')} className="text-[13px] font-semibold text-primary hover:underline">Open inbox</button>
      </div>
      {!list && <div className="space-y-1 p-3">{[0, 1, 2].map((i) => <div key={i} className="flex gap-3 p-2"><Skeleton className="size-10 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-3 w-1/3" /><Skeleton className="h-3 w-2/3" /></div></div>)}</div>}
      {list && list.length === 0 && <div className="flex flex-col items-center px-6 py-10 text-center"><Inbox className="size-7 text-[#D9CBB4]" /><p className="mt-2 text-sm text-muted-foreground">No messages yet. Messages from your contact form land here.</p></div>}
      {list && list.length > 0 && (
        <ul className="p-2">
          {list.slice(0, 4).map((c) => (
            <li key={c.id}>
              <button type="button" onClick={() => goTo('inbox')} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-[#FBF8F2]">
                <Avatar name={c.name} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2"><span className={cn('truncate text-sm', c.unread ? 'font-bold' : 'font-semibold')}>{c.name}</span><span className="shrink-0 text-[11px] text-muted-foreground">{ago(c.lastMessageAt)}</span></span>
                  <span className="flex items-center gap-1.5 text-[13px] text-muted-foreground">{/SMS/i.test(c.lastMessageType) ? <MessageSquare className="size-3 shrink-0" /> : <Mail className="size-3 shrink-0" />}<span className="truncate">{(c.lastMessage || '').replace(/<[^>]+>/g, '')}</span></span>
                </span>
                {c.unread > 0 && <span className="size-2 shrink-0 rounded-full bg-primary" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

function SiteCard({ data, goTo }) {
  const { site } = data
  const url = site.previewUrl
  return (
    <Card className="overflow-hidden">
      <div className="relative h-[230px] overflow-hidden border-b border-sand bg-[#EFE9DF]">
        {site.ready && url
          ? <ScaledFrame src={url} title="Your website preview" className="absolute inset-0" />
          : <div className="grid h-full place-items-center text-center"><div><Loader2 className="mx-auto size-6 animate-spin text-primary" /><p className="mt-3 text-sm font-semibold">Building your site · {site.percent ?? 0}%</p></div></div>}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/90 to-transparent" />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0"><p className="truncate font-semibold">{data.domain?.name || 'Your author website'}</p><p className="text-xs capitalize text-muted-foreground">{data.profile.style ? `${data.profile.style} design` : ''}</p></div>
          <Badge tone={site.ready ? 'green' : 'amber'}><span className={cn('size-1.5 rounded-full', site.ready ? 'bg-emerald-500' : 'bg-amber-500')} />{site.ready ? 'Live' : 'Building'}</Badge>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => goTo('website')} className="inline-flex h-10 items-center justify-center rounded-full border border-sand text-sm font-semibold hover:bg-paper">Edit site</button>
          {url ? <a href={url} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-ink text-sm font-semibold text-white hover:bg-ink2">Visit<ExternalLink className="size-3.5" /></a> : <span />}
        </div>
      </div>
    </Card>
  )
}

function TrialCard({ data, goTo }) {
  const trial = trialInfo(data.billing)
  if (!trial) return null
  return (
    <Card className="p-5">
      <p className="text-xs font-semibold text-muted-foreground">Free trial</p>
      <p className="mt-1 font-serif text-2xl">{trial.daysLeft} {trial.daysLeft === 1 ? 'day' : 'days'} left</p>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#F1EADF]"><div className="h-full rounded-full bg-gold" style={{ width: `${trial.percent}%` }} /></div>
      <p className="mt-2 text-xs text-muted-foreground">Ends {trial.endsOn}. <button type="button" onClick={() => goTo('account')} className="font-semibold text-primary hover:underline">Plan details</button></p>
    </Card>
  )
}

export default function OverviewPage({ data, fansTotal, goTo }) {
  const [reviews, setReviews] = useState(null)
  const [convos, setConvos] = useState(null)
  const momentum = data.tier === 'momentum'
  useEffect(() => {
    // Reviews and the inbox are Momentum features: a Foundation author's dashboard doesn't ask for them at all.
    if (!momentum) return
    myReviews().then((d) => setReviews(d.reviews.length)).catch(() => setReviews(0))
    if (data.site.hasSubAccount) myConversations().then((d) => setConvos(d.conversations)).catch(() => setConvos([]))
    else setConvos([])
  }, [data.site.hasSubAccount, momentum])
  const locked = <Lock className="size-6 text-ink/30" />
  const unread = convos?.filter((c) => c.unread > 0).length
  const first = (data.profile.name || '').split(' ')[0]
  const limit = data.bookLimit ?? 3
  const hour = new Date().getHours()
  const hello = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <>
      <PageHeader title={`${hello}${first ? `, ${first}` : ''}`} desc={data.site.ready ? 'Here’s what’s happening with your author website.' : 'Your website is being built. You can start adding books and reviews.'} />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <Stat icon={Users} label="Fans" value={fansTotal} note="On your reader list" onClick={() => goTo('fans')} />
        {momentum
          ? <Stat icon={Inbox} label="Unread messages" value={unread} note={convos ? `${convos.length} conversation${convos.length === 1 ? '' : 's'}` : ''} onClick={() => goTo('inbox')} accent={unread > 0} />
          : <Stat icon={Inbox} label="Inbox" value={locked} note="Momentum plan" onClick={() => goTo('inbox')} />}
        <Stat icon={BookOpen} label="Books" value={data.books.length} note={limit < 50 ? `${limit - data.books.length} of ${limit} slots free` : 'Unlimited on your plan'} onClick={() => goTo('books')} />
        {momentum
          ? <Stat icon={MessageSquareQuote} label="Reviews" value={reviews} note="Shown on your site" onClick={() => goTo('reviews')} />
          : <Stat icon={MessageSquareQuote} label="Reviews" value={locked} note="Momentum plan" onClick={() => goTo('reviews')} />}
      </div>
      <div className="mt-6 grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 space-y-6">
          <Checklist data={data} reviews={reviews} goTo={goTo} momentum={momentum} />
          {momentum && <RecentMessages list={convos} goTo={goTo} />}
        </div>
        <div className="space-y-4">
          <SiteCard data={data} goTo={goTo} />
          <TrialCard data={data} goTo={goTo} />
        </div>
      </div>
    </>
  )
}
