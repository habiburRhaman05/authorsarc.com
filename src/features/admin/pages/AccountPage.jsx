'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Camera, MonitorSmartphone } from 'lucide-react'
import { PageSkeleton } from '@/components/dashboard/DashboardShell'
import { Avatar, Badge, Btn, Card, Dialog, ErrorNote, Field, PageHeader, Section, TextInput } from '@/components/dashboard/kit'
import { ChangePassword, PasswordInput } from '@/features/auth/components/SecuritySettings'
import PhotoDialog from '../account/PhotoDialog'
import { useStaff } from '../AdminShell'
import { changeProfileEmail, fetchProfile, removeProfilePhoto, saveProfile, signOutOthers, uploadProfilePhoto } from '../api'
import { fileProblem } from '../media/files'
import { UploadButton } from '../media/MediaParts'
import { ROLES } from '../nav'
import { useLoad } from '../useLoad'

export default function AccountPage() {
  const { data, error, reload } = useLoad(fetchProfile)
  if (error) return <ErrorNote onRetry={reload}>{error}</ErrorNote>
  if (!data) return <PageSkeleton />
  return <Account first={data} />
}

function Account({ first }) {
  const { user, updateUser } = useStaff()
  const [{ profile, otherDevices }, setData] = useState(first)
  /** Every change answers with the whole profile; the sidebar follows at once. */
  const apply = (next) => { setData(next); updateUser(next.user) }
  const role = ROLES[user.role]
  return (
    <>
      <PageHeader title="My account" />
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-8">
        <Photo profile={profile} role={role} apply={apply} />
        <div className="min-w-0 max-w-3xl space-y-6">
          <Details profile={profile} apply={apply} />
          <SignIn profile={profile} otherDevices={otherDevices} apply={apply} onSignedOut={() => setData((d) => ({ ...d, otherDevices: 0 }))} />
          <ChangePassword onChanged={() => setData((d) => ({ ...d, otherDevices: 0 }))} />
        </div>
      </div>
    </>
  )
}

function Photo({ profile, role, apply }) {
  const [file, setFile] = useState(null)
  const [removing, setRemoving] = useState(false)
  const choose = ([next]) => { const problem = fileProblem(next, ['image']); if (problem) toast.error(problem); else setFile(next) }
  const remove = async () => {
    setRemoving(true)
    try { apply(await removeProfilePhoto()) } catch (e) { toast.error(e.message) } finally { setRemoving(false) }
  }
  return (
    <Card className="flex flex-col items-center p-6 text-center lg:sticky lg:top-24">
      <Avatar name={profile.name || profile.email} photo={profile.photoUrl} size="size-28" className="text-3xl" />
      <p className="mt-4 max-w-full truncate font-serif text-xl text-ink">{profile.name || profile.email}</p>
      {profile.jobTitle && <p className="max-w-full truncate text-sm text-muted-foreground">{profile.jobTitle}</p>}
      <Badge tone={role?.tone} className="mt-2.5">{role?.label}</Badge>
      <div className="mt-5 flex flex-wrap justify-center gap-1.5">
        <UploadButton kinds={['image']} multiple={false} variant="outline" size="sm" icon={Camera} onFiles={choose}>{profile.photoUrl ? 'Change photo' : 'Add a photo'}</UploadButton>
        {profile.photoUrl && <Btn size="sm" variant="ghost" loading={removing} onClick={remove}>Remove</Btn>}
      </div>
      {file && <PhotoDialog file={file} onClose={() => setFile(null)} onSave={async (photo) => { apply(await uploadProfilePhoto(photo)); setFile(null); toast.success('Photo saved') }} />}
    </Card>
  )
}

function Details({ profile, apply }) {
  const [form, setForm] = useState({ name: profile.name, jobTitle: profile.jobTitle, phone: profile.phone })
  const [busy, setBusy] = useState(false)
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const changed = Object.keys(form).some((key) => form[key].trim() !== profile[key])
  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    try { apply(await saveProfile(form)); toast.success('Saved') } catch (err) { toast.error(err.message) } finally { setBusy(false) }
  }
  return (
    <Section title="Profile" desc="Your team sees this next to your changes.">
      <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" required className="sm:col-span-2">{(id) => <TextInput id={id} autoComplete="name" maxLength={120} value={form.name} onChange={set('name')} />}</Field>
        <Field label="Job title">{(id) => <TextInput id={id} autoComplete="organization-title" maxLength={80} value={form.jobTitle} onChange={set('jobTitle')} />}</Field>
        <Field label="Phone">{(id) => <TextInput id={id} type="tel" autoComplete="tel" maxLength={40} value={form.phone} onChange={set('phone')} />}</Field>
        <div className="sm:col-span-2"><Btn type="submit" variant="primary" loading={busy} disabled={!changed || !form.name.trim()}>Save changes</Btn></div>
      </form>
    </Section>
  )
}

function SignIn({ profile, otherDevices, apply, onSignedOut }) {
  const [editing, setEditing] = useState(false)
  const [busy, setBusy] = useState(false)
  const leave = async () => {
    setBusy(true)
    try { await signOutOthers(); onSignedOut(); toast.success('Signed out on your other devices') } catch (e) { toast.error(e.message) } finally { setBusy(false) }
  }
  return (
    <Section title="Sign-in" bodyClass="divide-y divide-sand/70 py-0 sm:py-0">
      <div className="flex flex-wrap items-center justify-between gap-3 py-5">
        <div className="min-w-0"><p className="text-[13px] text-muted-foreground">Email</p><p className="truncate font-semibold text-ink">{profile.email}</p></div>
        <Btn size="sm" onClick={() => setEditing(true)}>Change email</Btn>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 py-5">
        <p className="flex items-center gap-3 text-sm text-ink"><MonitorSmartphone className="size-5 text-muted-foreground" />{otherDevices === 0 ? 'You are signed in on this device only.' : `You are also signed in on ${otherDevices} other ${otherDevices === 1 ? 'device' : 'devices'}.`}</p>
        {otherDevices > 0 && <Btn size="sm" loading={busy} onClick={leave}>Sign out there</Btn>}
      </div>
      {editing && <EmailDialog onClose={() => setEditing(false)} onDone={(next) => { apply(next); setEditing(false); toast.success('Email changed', { description: 'Use it the next time you sign in.' }) }} />}
    </Section>
  )
}

function EmailDialog({ onClose, onDone }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    setBusy(true); setError('')
    try { onDone(await changeProfileEmail(email, password)) } catch (err) { setError(err.message); setBusy(false) }
  }
  return (
    <Dialog open onClose={onClose} title="Change your email" desc="You will sign in with the new email. Your other devices are signed out."
      footer={<><Btn onClick={onClose}>Cancel</Btn><Btn variant="primary" type="submit" form="email" loading={busy} disabled={!email || !password}>Change email</Btn></>}>
      <form id="email" onSubmit={submit} className="space-y-5">
        {error && <ErrorNote>{error}</ErrorNote>}
        <Field label="New email">{(id) => <TextInput id={id} type="email" required autoFocus autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />}</Field>
        <Field label="Current password">{(id) => <PasswordInput id={id} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />}</Field>
      </form>
    </Dialog>
  )
}
