'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Check, Eye, EyeOff, LogOut, ShieldCheck } from 'lucide-react'
import { Btn, Field, Section, TextInput, Tip, TwoCol } from '@/components/dashboard/kit'
import { useNavigate } from '@/lib/router'
import { cn } from '@/lib/utils'
import { changePassword, logout } from '../api'

export function PasswordInput({ id, value, onChange, error, autoComplete }) {
  const [show, setShow] = useState(false)
  return (
    <div className="relative">
      <TextInput id={id} type={show ? 'text' : 'password'} autoComplete={autoComplete} value={value} onChange={onChange} error={error} className="pr-11" />
      <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-1.5 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground hover:text-ink">{show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button>
    </div>
  )
}

export function ChangePassword({ onChanged }) {
  const [f, setF] = useState({ cur: '', next: '', again: '' })
  const [tried, setTried] = useState(false)
  const [busy, setBusy] = useState(false)
  const rules = [[f.next.length >= 10, 'At least 10 characters'], [/\d/.test(f.next), 'Contains a number'], [f.next && f.next === f.again, 'Both new passwords match']]
  const errors = tried ? {
    cur: f.cur ? '' : 'Enter your current password.',
    next: rules[0][0] && rules[1][0] ? '' : 'Use at least 10 characters with a number.',
    again: rules[2][0] ? '' : 'The passwords do not match.',
  } : {}
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }))
  const submit = async (e) => {
    e.preventDefault()
    setTried(true)
    if (!f.cur || !rules.every(([ok]) => ok)) return
    setBusy(true)
    try {
      await changePassword(f.cur, f.next)
      setF({ cur: '', next: '', again: '' }); setTried(false)
      toast.success('Password changed', { description: 'Other devices were signed out.' })
      onChanged?.()
    } catch (err) { toast.error('Could not change the password', { description: err.message }) } finally { setBusy(false) }
  }
  return (
    <Section title="Password" desc="Changing it signs you out on other devices.">
      <form onSubmit={submit} noValidate className="max-w-md space-y-5">
        <Field label="Current password" error={errors.cur}>{(id) => <PasswordInput id={id} autoComplete="current-password" value={f.cur} onChange={set('cur')} error={errors.cur} />}</Field>
        <Field label="New password" error={errors.next}>{(id) => <PasswordInput id={id} autoComplete="new-password" value={f.next} onChange={set('next')} error={errors.next} />}</Field>
        <Field label="Repeat new password" error={errors.again}>{(id) => <PasswordInput id={id} autoComplete="new-password" value={f.again} onChange={set('again')} error={errors.again} />}</Field>
        <ul className="space-y-1.5">{rules.map(([ok, t]) => <li key={t} className={cn('flex items-center gap-2 text-xs', ok ? 'text-emerald-700' : 'text-muted-foreground')}><Check className={cn('size-3.5', ok ? 'opacity-100' : 'opacity-30')} />{t}</li>)}</ul>
        <Btn type="submit" variant="primary" loading={busy}>Update password</Btn>
      </form>
    </Section>
  )
}

/** The author's security page: sign-in email, sign out and change password. */
export default function SecuritySettings({ user }) {
  const navigate = useNavigate()
  return (
    <TwoCol aside={<Tip icon={ShieldCheck} title="Keep your account safe"><p>Use a password you don’t use anywhere else.</p></Tip>}>
      <Section title="Sign-in" desc="The email you use to sign in.">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div><p className="text-xs text-muted-foreground">Email</p><p className="font-semibold">{user?.email}</p></div>
          <Btn icon={LogOut} onClick={async () => { await logout(); navigate('/login', { replace: true }) }}>Sign out</Btn>
        </div>
      </Section>
      <ChangePassword />
    </TwoCol>
  )
}
