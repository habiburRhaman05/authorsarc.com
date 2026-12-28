'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { KeyRound, ShieldCheck, UserPlus } from 'lucide-react'
import { PageSkeleton } from '@/components/dashboard/DashboardShell'
import { ago, Avatar, Badge, Btn, Card, Drawer, ErrorNote, Field, PageHeader, TextInput, Tip, TwoCol, useConfirm } from '@/components/dashboard/kit'
import { cn } from '@/lib/utils'
import { cancelInvite, createMemberLink, fetchTeam, inviteMember, updateMember } from '../api'
import { useStaff } from '../AdminShell'
import LinkBox from '../components/LinkBox'
import { ROLES } from '../nav'
import { useLoad } from '../useLoad'

const STATE = { active: ['Active', 'green'], invited: ['Invited', 'amber'], disabled: ['Switched off', 'neutral'] }
const lastSeen = (m) => (m.lastLoginAt ? `Last sign-in: ${ago(m.lastLoginAt)}` : m.linkExpired ? 'The invitation link has expired' : 'Has not signed in yet')

export default function TeamPage() {
  const { user } = useStaff()
  const { data, error, reload } = useLoad(fetchTeam)
  const [inviting, setInviting] = useState(false)
  const [openId, setOpenId] = useState(null)
  if (error) return <ErrorNote onRetry={reload}>{error}</ErrorNote>
  if (!data) return <PageSkeleton />
  return (
    <>
      <PageHeader title="Team & roles" desc="The people who can open this admin area, and what each of them may do." actions={<Btn variant="primary" icon={UserPlus} onClick={() => setInviting(true)}>Invite someone</Btn>} />
      <TwoCol aside={(
        <Tip icon={ShieldCheck} title="What each role can do">
          {Object.values(ROLES).map((r) => <p key={r.label}><b className="font-semibold text-ink">{r.label}.</b> {r.desc}</p>)}
        </Tip>
      )}>
        <Card className="overflow-hidden">
          <ul className="divide-y divide-sand/70">
            {data.members.map((m) => (
              <li key={m.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 px-4 py-4 sm:px-6">
                <Avatar name={m.name || m.email} photo={m.photoUrl} />
                <div className="min-w-0 flex-1 basis-40">
                  <p className="truncate text-sm font-semibold text-ink">{m.name || m.email}{m.id === user.id && <span className="font-normal text-muted-foreground"> (you)</span>}</p>
                  <p className="truncate text-[13px] text-muted-foreground">{m.jobTitle ? `${m.jobTitle} · ${m.email}` : m.email}</p>
                  <p className="text-xs text-muted-foreground">{lastSeen(m)}</p>
                </div>
                <div className="flex items-center gap-1.5"><Badge tone={ROLES[m.role]?.tone}>{ROLES[m.role]?.label ?? m.role}</Badge>{m.status !== 'active' && <Badge tone={STATE[m.status][1]}>{STATE[m.status][0]}</Badge>}</div>
                {m.id !== user.id && <Btn size="sm" onClick={() => setOpenId(m.id)} aria-label={`Manage ${m.name || m.email}`}>Manage</Btn>}
              </li>
            ))}
          </ul>
        </Card>
      </TwoCol>
      {inviting && <InviteDrawer onClose={() => setInviting(false)} onDone={reload} />}
      {openId && <MemberDrawer key={openId} member={data.members.find((m) => m.id === openId)} onClose={() => setOpenId(null)} onDone={reload} />}
    </>
  )
}

function RolePicker({ value, onChange }) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-[13px] font-semibold text-ink">Role</legend>
      <div className="space-y-2">
        {Object.entries(ROLES).map(([key, role]) => (
          <label key={key} className={cn('flex cursor-pointer gap-3 rounded-xl border p-3.5 transition-colors focus-within:ring-4 focus-within:ring-primary/10', value === key ? 'border-primary bg-primary/[.04]' : 'border-sand hover:border-ink/25')}>
            <input type="radio" name="role" value={key} checked={value === key} onChange={() => onChange(key)} className="mt-0.5 size-4 accent-[#F05B45]" />
            <span><span className="block text-sm font-semibold text-ink">{role.label}</span><span className="block text-[13px] text-muted-foreground">{role.desc}</span></span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function InviteDrawer({ onClose, onDone }) {
  const [form, setForm] = useState({ name: '', email: '', role: 'admin' })
  const [link, setLink] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const submit = async (e) => {
    e.preventDefault()
    setBusy(true); setError('')
    try { setLink(await inviteMember(form)); onDone() } catch (err) { setError(err.message) } finally { setBusy(false) }
  }
  return (
    <Drawer open onClose={onClose} title={link ? 'Invitation ready' : 'Invite someone'} desc={link ? undefined : 'They get a link to choose their own password.'}
      footer={link ? <Btn variant="primary" onClick={onClose}>Done</Btn> : <><Btn onClick={onClose}>Cancel</Btn><Btn variant="primary" type="submit" form="invite" loading={busy}>Create invitation</Btn></>}>
      {link ? <LinkBox link={link}>Please send this link to {form.name}.</LinkBox> : (
        <form id="invite" onSubmit={submit} className="space-y-5">
          {error && <ErrorNote>{error}</ErrorNote>}
          <Field label="Name" required>{(id) => <TextInput id={id} required maxLength={120} autoFocus value={form.name} onChange={set('name')} />}</Field>
          <Field label="Email" required hint="An email that is not used for an author account.">{(id) => <TextInput id={id} type="email" required value={form.email} onChange={set('email')} />}</Field>
          <RolePicker value={form.role} onChange={(role) => setForm((f) => ({ ...f, role }))} />
        </form>
      )}
    </Drawer>
  )
}

function MemberDrawer({ member, onClose, onDone }) {
  const confirm = useConfirm()
  const saved = { name: member?.name ?? '', jobTitle: member?.jobTitle ?? '', phone: member?.phone ?? '', role: member?.role }
  const [form, setForm] = useState(saved)
  const [link, setLink] = useState(null)
  const [busy, setBusy] = useState('')
  if (!member) return null
  const name = member.name || member.email
  const act = async (key, run, done) => {
    setBusy(key)
    try { const result = await run(); if (done) toast.success(done); await onDone(); return result } catch (e) { toast.error(e.message); return null } finally { setBusy('') }
  }
  const off = member.status === 'disabled'
  const switchLogin = async () => {
    if (!off && !(await confirm({ title: `Switch off ${name}'s login?`, desc: 'They are signed out everywhere at once. You can switch it on again later.', confirmLabel: 'Switch off', tone: 'danger' }))) return
    act('login', () => updateMember(member.id, { disabled: !off }), off ? 'Login is on' : 'Login is off')
  }
  const cancel = async () => {
    if (!(await confirm({ title: `Cancel the invitation for ${name}?`, desc: 'Their link stops working.', confirmLabel: 'Cancel invitation', cancelLabel: 'Keep it', tone: 'danger' }))) return
    if (await act('cancel', () => cancelInvite(member.id), 'Invitation cancelled')) onClose()
  }
  return (
    <Drawer open onClose={onClose} title={name} desc={member.email}
      footer={<><Btn onClick={onClose}>Close</Btn><Btn variant="primary" disabled={!form.name.trim() || Object.keys(saved).every((key) => form[key] === saved[key])} loading={busy === 'save'} onClick={() => act('save', () => updateMember(member.id, form), 'Saved')}>Save</Btn></>}>
      <div className="space-y-7">
        <div className="grid gap-4 sm:grid-cols-2">
          {[['name', 'Name', 120, true], ['jobTitle', 'Job title', 80], ['phone', 'Phone', 40]].map(([key, label, max, wide]) => (
            <Field key={key} label={label} required={wide} className={wide ? 'sm:col-span-2' : ''}>{(id) => <TextInput id={id} maxLength={max} value={form[key]} onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} />}</Field>
          ))}
        </div>
        <RolePicker value={form.role} onChange={(role) => setForm((f) => ({ ...f, role }))} />
        <div className="border-t border-sand pt-6">
          <h3 className="text-[15px] font-semibold text-ink">Login</h3>
          <p className="mt-0.5 text-[13px] text-muted-foreground">{off ? 'This login is switched off.' : lastSeen(member)}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {!off && <Btn icon={KeyRound} loading={busy === 'link'} onClick={async () => setLink(await act('link', () => createMemberLink(member.id)))}>{member.status === 'invited' ? 'New invitation link' : 'Password reset link'}</Btn>}
            {member.status === 'invited'
              ? <Btn variant="danger-ghost" loading={busy === 'cancel'} onClick={cancel}>Cancel invitation</Btn>
              : <Btn variant={off ? 'primary' : 'danger-ghost'} loading={busy === 'login'} onClick={switchLogin}>{off ? 'Switch login on' : 'Switch login off'}</Btn>}
          </div>
          {link && <div className="mt-4"><LinkBox link={link}>Please send this link to {name}.</LinkBox></div>}
        </div>
      </div>
    </Drawer>
  )
}
