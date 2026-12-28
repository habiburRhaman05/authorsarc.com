'use client'

import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AlertCircle, Loader2, X } from 'lucide-react'
import { cn } from '@/lib/utils'

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */
const BTN = {
  primary: 'bg-primary text-white shadow-[0_6px_16px_-8px_rgba(240,91,69,.7)] hover:bg-rustdeep',
  dark: 'bg-ink text-white hover:bg-ink2',
  outline: 'border border-sand bg-white text-ink hover:border-ink/25 hover:bg-paper',
  ghost: 'text-muted-foreground hover:bg-ink/[.04] hover:text-ink',
  danger: 'bg-red-600 text-white hover:bg-red-700',
  'danger-ghost': 'text-red-600 hover:bg-red-50',
}
const SIZE = { sm: 'h-8 gap-1.5 px-3 text-xs', md: 'h-10 gap-2 px-4 text-sm', lg: 'h-11 gap-2 px-5 text-sm', icon: 'size-9 justify-center', 'icon-sm': 'size-8 justify-center' }

export function Btn({ variant = 'outline', size = 'md', loading = false, icon: Icon, className, children, disabled, ...props }) {
  return (
    <button
      type="button"
      disabled={disabled || loading}
      className={cn('inline-flex shrink-0 items-center rounded-full font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50', BTN[variant], SIZE[size], className)}
      {...props}
    >
      {loading ? <Loader2 className="size-4 animate-spin" /> : Icon ? <Icon className={size === 'sm' ? 'size-3.5' : 'size-4'} /> : null}
      {children}
    </button>
  )
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */
export function PageHeader({ title, desc, actions, children }) {
  return (
    <div className="mb-6 sm:mb-8">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div className="min-w-0">
          <h1 className="font-serif text-[28px] leading-tight tracking-tight text-ink sm:text-[34px]">{title}</h1>
          {desc && <p className="mt-1.5 max-w-2xl text-[15px] text-muted-foreground">{desc}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {children}
    </div>
  )
}

/** Underlined sub-tabs, scrollable on phones. items: [id, label, count?] */
export function SubTabs({ items, value, onChange }) {
  return (
    <div className="mt-6 -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0 [scrollbar-width:none]">
      <div role="tablist" className="flex min-w-max gap-6 border-b border-sand">
        {items.map(([id, label, count]) => {
          const on = value === id
          return (
            <button key={id} role="tab" type="button" aria-selected={on} onClick={() => onChange(id)}
              className={cn('relative -mb-px flex items-center gap-2 border-b-2 pb-3 pt-1 text-sm font-semibold transition-colors', on ? 'border-primary text-ink' : 'border-transparent text-muted-foreground hover:text-ink')}>
              {label}
              {count != null && <span className={cn('rounded-full px-1.5 py-px text-[11px] tabular-nums', on ? 'bg-primary/10 text-primary' : 'bg-ink/[.06] text-muted-foreground')}>{count}</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}

/** Main column + sticky side column (help, previews). Uses the width on large screens. */
export function TwoCol({ children, aside }) {
  return (
    <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-8">
      <div className="min-w-0 space-y-6">{children}</div>
      {aside && <aside className="min-w-0 space-y-4 xl:sticky xl:top-24">{aside}</aside>}
    </div>
  )
}

export function Card({ className, children, ...props }) {
  return <div className={cn('rounded-2xl border border-sand bg-white shadow-[0_1px_2px_rgba(25,26,34,.04)]', className)} {...props}>{children}</div>
}

/** A titled block inside a page: header row, then content. */
export function Section({ title, desc, action, children, className, bodyClass }) {
  return (
    <Card className={className}>
      {(title || action) && (
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-sand/70 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <h2 className="text-[15px] font-semibold text-ink">{title}</h2>
            {desc && <p className="mt-0.5 text-[13px] text-muted-foreground">{desc}</p>}
          </div>
          {action}
        </div>
      )}
      <div className={cn('p-5 sm:p-6', bodyClass)}>{children}</div>
    </Card>
  )
}

/** Side tip card. */
export function Tip({ icon: Icon, title, children, tone = 'paper' }) {
  return (
    <div className={cn('rounded-2xl border p-5 text-sm', tone === 'paper' ? 'border-sand bg-[#F6F1E8]' : 'border-gold/40 bg-gold/10')}>
      <p className="flex items-center gap-2 font-semibold text-ink">{Icon && <Icon className="size-4 text-primary" />}{title}</p>
      <div className="mt-2 space-y-2 text-[13px] leading-relaxed text-muted-foreground">{children}</div>
    </div>
  )
}

export function Badge({ tone = 'neutral', children, className }) {
  const tones = {
    neutral: 'bg-ink/[.06] text-ink/70', green: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/15',
    amber: 'bg-amber-50 text-amber-800 ring-1 ring-amber-600/15', coral: 'bg-primary/10 text-primary', gold: 'bg-gold/20 text-[#8A6410]',
    red: 'bg-red-50 text-red-700 ring-1 ring-red-600/15', blue: 'bg-sky-50 text-sky-700 ring-1 ring-sky-600/15',
  }
  return <span className={cn('inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold', tones[tone], className)}>{children}</span>
}

export function EmptyState({ icon: Icon, title, children, action, className }) {
  return (
    <div className={cn('flex flex-col items-center px-6 py-14 text-center', className)}>
      {Icon && <span className="grid size-14 place-items-center rounded-2xl bg-[#F6F1E8] text-primary ring-1 ring-sand"><Icon className="size-6" /></span>}
      <p className="mt-4 font-serif text-xl text-ink">{title}</p>
      {children && <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">{children}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export function Skeleton({ className }) {
  return <span className={cn('block animate-pulse rounded-lg bg-sand/60', className)} />
}

/** A page shown at desktop width (1280px) and scaled down to fit its box. */
export function ScaledFrame({ src, title, width = 1280, className, interactive = false, frameKey }) {
  const box = useRef(null)
  const [size, setSize] = useState(null)
  useEffect(() => {
    const el = box.current
    if (!el) return undefined
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const s = size ? size.w / width : 0
  return (
    <div ref={box} className={cn('relative overflow-hidden bg-white', className)}>
      {size && s > 0 && (
        <iframe key={frameKey} src={src} title={title} tabIndex={interactive ? undefined : -1} aria-hidden={interactive ? undefined : true}
          style={{ width, height: size.h / s, transform: `scale(${s})`, transformOrigin: '0 0' }}
          className={cn('absolute left-0 top-0 border-0', !interactive && 'pointer-events-none')} />
      )}
    </div>
  )
}


export function ErrorNote({ children, onRetry }) {
  return (
    <div role="alert" className="flex flex-wrap items-center gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
      <AlertCircle className="size-4 shrink-0" />
      <span className="min-w-0 flex-1">{children}</span>
      {onRetry && <Btn size="sm" onClick={onRetry}>Try again</Btn>}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Form fields                                                         */
/* ------------------------------------------------------------------ */
export const inputCls = (error, changed) => cn(
  'w-full rounded-xl border bg-white px-3.5 text-[15px] text-ink outline-none transition placeholder:text-muted-foreground/70 focus:ring-4 sm:text-sm',
  error ? 'border-red-400 focus:border-red-500 focus:ring-red-500/10' : changed ? 'border-gold focus:border-primary focus:ring-primary/10' : 'border-[#E3D8C6] hover:border-ink/25 focus:border-primary focus:ring-primary/10',
)

/** Label + hint + control + error + character counter. */
export function Field({ label, hint, error, count, max, recommended, required, children, className, id: givenId }) {
  const auto = useId()
  const id = givenId ?? auto
  const over = recommended && count > recommended
  return (
    <div className={className}>
      {label && (
        <div className="mb-1.5 flex items-baseline justify-between gap-3">
          <label htmlFor={id} className="text-[13px] font-semibold text-ink">{label}{required && <span className="ml-0.5 text-primary">*</span>}</label>
          {(recommended || max) && count != null && (
            <span className={cn('text-[11px] tabular-nums', over ? 'text-amber-600' : 'text-muted-foreground')}>{count}/{recommended || max}</span>
          )}
        </div>
      )}
      {typeof children === 'function' ? children(id) : children}
      {error
        ? <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"><AlertCircle className="size-3.5 shrink-0" />{error}</p>
        : hint ? <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{hint}</p> : null}
      {!error && over && <p className="mt-1 text-[11px] text-amber-600">Longer than recommended: it may be cut off.</p>}
    </div>
  )
}

export function TextInput({ error, changed, className, ...props }) {
  return <input className={cn(inputCls(error, changed), 'h-11', className)} aria-invalid={error ? true : undefined} {...props} />
}

export function TextArea({ error, changed, className, rows = 4, ...props }) {
  return <textarea rows={rows} className={cn(inputCls(error, changed), 'resize-y py-2.5 leading-relaxed', className)} aria-invalid={error ? true : undefined} {...props} />
}

export function Select({ error, className, children, ...props }) {
  return <select className={cn(inputCls(error), 'h-11 pr-9', className)} {...props}>{children}</select>
}

/* ------------------------------------------------------------------ */
/* Overlays                                                            */
/* ------------------------------------------------------------------ */
const overlays = [] // open drawers and dialogs; Esc closes only the one on top
function useOverlay(open, onClose) {
  const close = useRef(onClose)
  useEffect(() => { close.current = onClose })
  useEffect(() => {
    if (!open) return undefined
    const me = {}
    overlays.push(me)
    const onKey = (e) => e.key === 'Escape' && overlays.at(-1) === me && close.current?.()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { overlays.splice(overlays.indexOf(me), 1); document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [open])
}

/** Right-side panel for add/edit forms. footer = sticky action row. */
export function Drawer({ open, onClose, title, desc, children, footer, width = 'max-w-[560px]' }) {
  useOverlay(open, onClose)
  if (!open) return null
  return createPortal(
    <div className="fixed inset-0 z-[90]" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-[2px] animate-in fade-in duration-200" onClick={onClose} />
      <div className={cn('absolute inset-y-0 right-0 flex w-full flex-col bg-white shadow-2xl animate-in slide-in-from-right duration-300', width)}>
        <div className="flex items-start justify-between gap-4 border-b border-sand px-5 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <h2 className="font-serif text-2xl text-ink">{title}</h2>
            {desc && <p className="mt-0.5 text-sm text-muted-foreground">{desc}</p>}
          </div>
          <Btn variant="ghost" size="icon" onClick={onClose} aria-label="Close"><X className="size-4" /></Btn>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-7">{children}</div>
        {footer && <div className="flex items-center justify-end gap-2 border-t border-sand bg-white px-5 py-3.5 sm:px-7">{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}

export function Dialog({ open, onClose, title, desc, children, footer, className }) {
  useOverlay(open, onClose)
  if (!open) return null
  return createPortal(
    <div className="fixed inset-0 z-[100] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-ink/45 backdrop-blur-[2px] animate-in fade-in duration-200" onClick={onClose} />
      <div className={cn('relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200 sm:p-7', className)}>
        <h2 className="font-serif text-2xl text-ink">{title}</h2>
        {desc && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>}
        {children && <div className="mt-5">{children}</div>}
        {footer && <div className="mt-6 flex flex-wrap justify-end gap-2">{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}

/* confirm({ title, desc, confirmLabel, tone }) -> Promise<boolean> */
const ConfirmCtx = createContext(async () => false)
export const useConfirm = () => useContext(ConfirmCtx)

export function ConfirmProvider({ children }) {
  const [state, setState] = useState(null)
  const resolver = useRef(null)
  const confirm = useCallback((opts) => new Promise((resolve) => { resolver.current = resolve; setState(opts) }), [])
  const done = (value) => { resolver.current?.(value); resolver.current = null; setState(null) }
  return (
    <ConfirmCtx.Provider value={confirm}>
      {children}
      <Dialog open={Boolean(state)} onClose={() => done(false)} title={state?.title} desc={state?.desc}
        footer={<>
          <Btn onClick={() => done(false)}>{state?.cancelLabel ?? 'Cancel'}</Btn>
          <Btn variant={state?.tone === 'danger' ? 'danger' : 'primary'} onClick={() => done(true)} autoFocus>{state?.confirmLabel ?? 'Confirm'}</Btn>
        </>} />
    </ConfirmCtx.Provider>
  )
}

/* ------------------------------------------------------------------ */
/* Small bits                                                          */
/* ------------------------------------------------------------------ */
export const initials = (name) => ((name || '').match(/\p{L}+/gu) || ['?']).map((w) => w[0]).slice(0, 2).join('').toUpperCase()

const AVATAR_TONES = ['bg-[#FCE3DD] text-[#B23A28]', 'bg-[#F6E7C4] text-[#7A5A12]', 'bg-[#E3ECE4] text-[#2F5B3A]', 'bg-[#E4E6F3] text-[#3A3F7A]', 'bg-[#F1E2EC] text-[#7A2F5E]']
export function Avatar({ name, photo, size = 'size-10', className }) {
  if (photo) return <img src={photo} alt="" className={cn('shrink-0 rounded-full object-cover', size, className)} />
  const n = [...(name || '?')].reduce((a, c) => a + c.charCodeAt(0), 0)
  return <span className={cn('grid shrink-0 place-items-center rounded-full text-xs font-bold', AVATAR_TONES[n % AVATAR_TONES.length], size, className)}>{initials(name)}</span>
}

export function Toggle({ checked, onChange, label, disabled }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} disabled={disabled} onClick={() => onChange(!checked)}
      className={cn('relative h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/25 disabled:opacity-50', checked ? 'bg-primary' : 'bg-stone-300')}>
      <span className={cn('absolute top-0.5 size-5 rounded-full bg-white shadow transition-all', checked ? 'left-[22px]' : 'left-0.5')} />
    </button>
  )
}

/** "3 min ago", "Yesterday", "Mar 4" */
export function ago(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  const s = (Date.now() - d.getTime()) / 1000
  if (s < 60) return 'Just now'
  if (s < 3600) return `${Math.floor(s / 60)} min ago`
  if (d.toDateString() === new Date().toDateString()) return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  const y = new Date(); y.setDate(y.getDate() - 1)
  if (d.toDateString() === y.toDateString()) return 'Yesterday'
  return d.toLocaleDateString([], { month: 'short', day: 'numeric', ...(d.getFullYear() !== new Date().getFullYear() ? { year: 'numeric' } : {}) })
}
