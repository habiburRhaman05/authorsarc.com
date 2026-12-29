'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { ArrowLeft, ExternalLink, KeyRound, RefreshCw, RotateCcw } from 'lucide-react'
import { PageSkeleton } from '@/components/dashboard/DashboardShell'
import { Badge, Btn, ErrorNote, PageHeader, Section, Select, TextInput, TwoCol, useConfirm } from '@/components/dashboard/kit'
import { Link } from '@/lib/router'
import { createLoginLink, deactivateAuthor, linkPayment, fetchAuthor, reactivateAuthor, resyncAuthor, retryBuild, setAuthorAccess, setAuthorLogin } from '../api'
import { useStaff } from '../AdminShell'
import LinkBox from '../components/LinkBox'
import { dateTime, eventLabel, StatusBadge, TierBadge } from '../components/status'
import { ADMIN_HOME } from '../nav'
import { useLoad } from '../useLoad'

const LINKS = [['preview', 'Website'], ['ghlAccount', 'GHL account'], ['ghlBilling', 'GHL billing'], ['ghlContact', 'GHL contact']]

/** One author: status, plan and access, login, details and history. What can be changed depends on the role. */
export default function AuthorPage({ email }) {
  const { can } = useStaff()
  const { data, error, reload } = useLoad(() => fetchAuthor(email), [email])
  const [busy, setBusy] = useState('')
  const act = async (name, run, done) => {
    setBusy(name)
    try { const result = await run(); if (done) toast.success(done); await reload(); return result } catch (e) { toast.error(e.message); return null } finally { setBusy('') }
  }
  const back = <Link to={`${ADMIN_HOME}/authors`} className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-ink"><ArrowLeft className="size-4" />All authors</Link>
  if (error) return <>{back}<ErrorNote onRetry={reload}>{error}</ErrorNote></>
  if (!data) return <PageSkeleton />
  const { author } = data
  const props = { email, data, act, busy, canManage: can('authors.manage') }
  return (
    <>
      {back}
      <PageHeader title={author.name || email} desc={email} actions={LINKS.filter(([k]) => data.links[k]).map(([k, label]) => (
        <a key={k} href={data.links[k]} target="_blank" rel="noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-full border border-sand bg-white px-3.5 text-sm font-semibold text-ink hover:border-ink/25">{label}<ExternalLink className="size-3.5 text-muted-foreground" /></a>
      ))} />
      <TwoCol aside={<><Login {...props} /><History events={data.events} /></>}>
        {author.status === 'pending_checkout' && props.canManage && <Payment {...props} />}
        <Website {...props} />
        <Access {...props} />
        <Details author={author} books={data.books} />
        {data.ghlFailures.length > 0 && <Failures items={data.ghlFailures} />}
      </TwoCol>
    </>
  )
}

const Row = ({ label, children }) => (children ? <div className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:gap-4"><dt className="w-40 shrink-0 text-muted-foreground">{label}</dt><dd className="min-w-0 break-words text-ink">{children}</dd></div> : null)

/** The author signed up but their payment came in under another email. */
function Payment({ email, data, act, busy }) {
  const [paidEmail, setPaidEmail] = useState(data.reportedPayment ?? '')
  return (
    <Section title="Connect a payment" desc="For an author who paid with a different email than they signed up with.">
      {data.reportedPayment && <p className="mb-4 rounded-xl bg-[#FFF3EA] p-3 text-sm text-ink">The author says they paid with <b className="font-semibold">{data.reportedPayment}</b>. Please check in GHL that this payment is theirs.</p>}
      <form className="flex flex-col gap-2 sm:flex-row" onSubmit={(e) => { e.preventDefault(); act('payment', () => linkPayment(email, paidEmail), 'Payment connected, the website is being built') }}>
        <TextInput type="email" required aria-label="Email they paid with" placeholder="Email they paid with" value={paidEmail} onChange={(e) => setPaidEmail(e.target.value)} />
        <Btn variant="primary" type="submit" className="shrink-0" loading={busy === 'payment'}>Connect and build</Btn>
      </form>
    </Section>
  )
}

function Website({ email, data: { author }, act, busy }) {
  return (
    <Section title="Website" action={<StatusBadge value={author.status} />}>
      {author.error && <p className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-800">{author.error}</p>}
      <dl className="-my-2.5 divide-y divide-sand/70 text-sm">
        <Row label="Style"><span className="capitalize">{author.template || '-'}</span></Row>
        <Row label="Sub-account"><span className="font-mono text-xs">{author.locationId || 'Not created yet'}</span></Row>
        <Row label="Own domain">{author.customDomain && <>{author.customDomain} <span className="text-muted-foreground">({author.domainStatus || 'not checked'})</span></>}</Row>
      </dl>
      <div className="mt-5 flex flex-wrap gap-2">
        {author.status === 'error' && <Btn variant="primary" icon={RotateCcw} loading={busy === 'retry'} onClick={() => act('retry', () => retryBuild(email), 'Build restarted')}>Retry build</Btn>}
        <Btn icon={RefreshCw} loading={busy === 'books'} onClick={() => act('books', () => resyncAuthor(email, 'books'), 'Books sent to the website again')}>Send books again</Btn>
      </div>
    </Section>
  )
}

function Access({ email, data, act, busy, canManage }) {
  const { author, access, tier } = data
  const confirm = useConfirm()
  const [interval, setPeriod] = useState(author.planInterval || 'month')
  useEffect(() => { setPeriod(author.planInterval || 'month') }, [author.planInterval])
  const desc = access.locked
    ? `The dashboard is locked: ${access.reason === 'trial_ended' ? 'the trial ended' : 'the plan is cancelled'}. The author only sees the upgrade screen.`
    : author.adminManaged ? 'Managed by hand: billing changes in GHL are ignored for this author.' : 'Follows GHL billing automatically.'
  const deactivate = async () => {
    if (await confirm({ title: 'Deactivate this author?', desc: 'Their website goes offline and their dashboard locks. Nothing is deleted.', confirmLabel: 'Deactivate', tone: 'danger' })) act('off', () => deactivateAuthor(email), 'Author deactivated')
  }
  const other = tier === 'momentum' ? 'foundation' : 'momentum'
  return (
    <Section title="Plan & access" desc={desc} action={access.locked ? <Badge tone="red">Locked</Badge> : <StatusBadge value={author.billingStatus} />}>
      <dl className="-my-2.5 divide-y divide-sand/70 text-sm">
        <Row label="Plan level"><span className="flex flex-wrap items-center gap-3"><TierBadge tier={tier} />{canManage && author.adminManaged && <Btn size="sm" loading={busy === 'tier'} onClick={() => act('tier', () => setAuthorAccess(email, { tier: other }), 'Plan level saved')}>Change to {other === 'momentum' ? 'Momentum' : 'Foundation'}</Btn>}</span></Row>
        <Row label="Paid">{canManage
          ? <span className="flex flex-wrap items-center gap-2"><Select aria-label="Plan period" value={interval} onChange={(e) => setPeriod(e.target.value)} className="!h-9 w-auto"><option value="month">Monthly (up to 3 books)</option><option value="year">Yearly (unlimited books)</option></Select>{interval !== (author.planInterval || 'month') && <Btn size="sm" variant="primary" loading={busy === 'interval'} onClick={() => act('interval', () => setAuthorAccess(email, { interval }), 'Plan period saved')}>Save</Btn>}</span>
          : author.planInterval === 'year' ? 'Yearly' : 'Monthly'}</Row>
        <Row label="Trial ends">{author.trialEndAt}</Row>
      </dl>
      <div className="mt-5 flex flex-wrap gap-2">
        <Btn icon={RefreshCw} loading={busy === 'plan'} onClick={() => act('plan', () => resyncAuthor(email, 'plan'), 'Plan read from GHL again')}>Read plan from GHL</Btn>
        {canManage && (
          <>
            {(access.locked || author.billingStatus !== 'active') && <Btn variant="primary" loading={busy === 'on'} onClick={() => act('on', () => reactivateAuthor(email, interval), 'Author is active, managed by hand')}>{access.locked ? 'Reactivate' : 'Mark as active'}</Btn>}
            <Btn loading={busy === 'managed'} onClick={() => act('managed', () => setAuthorAccess(email, { adminManaged: !author.adminManaged }), author.adminManaged ? 'GHL billing decides again' : 'Now managed by hand')}>{author.adminManaged ? 'Follow GHL billing again' : 'Manage by hand'}</Btn>
            {!access.locked && <Btn variant="danger-ghost" loading={busy === 'off'} onClick={deactivate}>Deactivate</Btn>}
          </>
        )}
      </div>
    </Section>
  )
}

function Login({ email, data: { login }, act, busy, canManage }) {
  const [link, setLink] = useState(null)
  const state = !login ? 'No login yet.' : login.disabled ? 'This login is switched off.' : login.hasPassword ? `Last sign-in: ${dateTime(login.lastLoginAt)}` : 'No password chosen yet.'
  return (
    <Section title="Dashboard login" desc={state}>
      <div className="flex flex-wrap gap-2">
        <Btn icon={KeyRound} loading={busy === 'link'} onClick={async () => setLink(await act('link', () => createLoginLink(email)))}>Create sign-in link</Btn>
        {canManage && login?.hasPassword && <Btn variant={login.disabled ? 'outline' : 'danger-ghost'} loading={busy === 'login'} onClick={() => act('login', () => setAuthorLogin(email, !login.disabled), login.disabled ? 'Login is on' : 'Login is off')}>{login.disabled ? 'Switch login on' : 'Switch login off'}</Btn>}
      </div>
      {link && <div className="mt-4"><LinkBox link={link}>Please send this link to the author. They choose a new password with it.</LinkBox></div>}
    </Section>
  )
}

function Details({ author, books }) {
  const rows = [['Book', author.title], ['Subtitle', author.subtitle], ['Genre', author.genre], ['ISBN', author.isbn], ['Publisher', author.publisher], ['Amazon', author.amazonLink], ['Phone', author.signup?.phone], ['Website', author.website], ['Books in total', books.length > 1 ? books.length : null]]
  return <Section title="Book & profile"><dl className="-my-2.5 divide-y divide-sand/70 text-sm">{rows.map(([label, value]) => <Row key={label} label={label}>{value}</Row>)}</dl></Section>
}

function Failures({ items }) {
  return (
    <Section title="Recent GHL errors" desc="The latest failed calls for this author.">
      <ul className="space-y-3 text-[13px]">
        {items.map((f, i) => <li key={i} className="flex justify-between gap-4"><span className="min-w-0 break-words"><b className="font-semibold">{f.flow}</b> {f.method} {f.path} <span className="text-red-700">{f.status}</span>{f.note ? `, ${f.note}` : ''}</span><span className="shrink-0 text-muted-foreground">{dateTime(f.at)}</span></li>)}
      </ul>
    </Section>
  )
}

function History({ events }) {
  return (
    <Section title="History" desc="The latest 50 events." bodyClass="max-h-[420px] overflow-y-auto">
      {events.length === 0 ? <p className="text-sm text-muted-foreground">Nothing yet.</p> : (
        <ol className="space-y-3 text-sm">
          {events.map((e) => <li key={e.id}><p className="font-medium text-ink">{eventLabel(e.kind)}</p><p className="text-xs text-muted-foreground">{dateTime(e.createdAt)}{e.detail?.by ? ` by ${e.detail.by}` : ''}</p></li>)}
        </ol>
      )}
    </Section>
  )
}
