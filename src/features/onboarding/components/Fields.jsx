'use client'

import { useEffect, useRef, useState } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { Check, ExternalLink, ImagePlus, Trash2, UploadCloud } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useOffers } from '@/content/ContentProvider'

const Meta = ({ required, optional }) =>
  required ? <span className="text-[11px] font-semibold text-primary">Required</span> : optional ? <span className="text-[11px] font-medium text-muted-foreground">Optional</span> : null

const filled = (v) => String(v ?? '').trim() !== ''

/* ------------------------------------------------------------------ */
/* Text input                                                           */
/* ------------------------------------------------------------------ */
export function TextField({ name, label, required, optional = !required, hint, icon: Icon, prefix, className, ...rest }) {
  const { control } = useFormContext()
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const ok = fieldState.isTouched && !fieldState.invalid && filled(field.value)
        return (
          <FormItem className={className}>
            <div className="flex items-end justify-between gap-3"><FormLabel>{label}</FormLabel><Meta required={required} optional={optional} /></div>
            <div className="group relative">
              {Icon && <Icon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" />}
              {prefix && <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[15px] text-muted-foreground/80">{prefix}</span>}
              <FormControl>
                <Input
                  {...field}
                  value={field.value ?? ''}
                  className={cn('pr-10', Icon && 'pl-10')}
                  style={prefix ? { paddingLeft: `calc(${(prefix.length * 0.52).toFixed(2)}em + 1.35rem)` } : undefined}
                  {...rest}
                />
              </FormControl>
              {ok && <Check className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-emerald-500 animate-in zoom-in-50 duration-200" strokeWidth={3} />}
            </div>
            {hint && !fieldState.error && <FormDescription>{hint}</FormDescription>}
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Textarea with live counter                                           */
/* ------------------------------------------------------------------ */
export function TextAreaField({ name, label, required, optional = !required, hint, max = 1500, min = 0, rows = 5, ...rest }) {
  const { control } = useFormContext()
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const len = (field.value ?? '').trim().length
        const tone = len > max ? 'text-destructive' : min && len < min ? 'text-muted-foreground' : 'text-emerald-600'
        return (
          <FormItem>
            <div className="flex items-end justify-between gap-3"><FormLabel>{label}</FormLabel><Meta required={required} optional={optional} /></div>
            <FormControl><Textarea {...field} value={field.value ?? ''} rows={rows} {...rest} /></FormControl>
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">{hint && !fieldState.error ? <FormDescription>{hint}</FormDescription> : <FormMessage />}</div>
              <span className={cn('shrink-0 text-xs font-medium tabular-nums transition-colors', tone)}>{len}{min ? ` / ${min}+` : ''}{!min && max ? ` / ${max}` : ''}</span>
            </div>
          </FormItem>
        )
      }}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Select                                                               */
/* ------------------------------------------------------------------ */
export function SelectField({ name, label, required, optional = !required, hint, placeholder = 'Choose…', options }) {
  const { control } = useFormContext()
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <div className="flex items-end justify-between gap-3"><FormLabel>{label}</FormLabel><Meta required={required} optional={optional} /></div>
          <Select value={field.value || undefined} onValueChange={field.onChange} onOpenChange={(o) => !o && field.onBlur()}>
            <FormControl><SelectTrigger ref={field.ref}><SelectValue placeholder={placeholder} /></SelectTrigger></FormControl>
            <SelectContent>{options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
          </Select>
          {hint && <FormDescription>{hint}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

/* ------------------------------------------------------------------ */
/* File drop zone                                                       */
/* ------------------------------------------------------------------ */
const kb = (n) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`)

export function FileField({ name, label, optional = true, required, title = 'Click to upload or drag & drop', hint, shape = 'wide', Icon = ImagePlus }) {
  const { control, trigger } = useFormContext()
  const inputRef = useRef(null)
  const [drag, setDrag] = useState(false)
  const [preview, setPreview] = useState(null)
  const file = useWatch({ control, name })

  useEffect(() => {
    if (!file) { setPreview(null); return }
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const pick = (f) => {
          if (!f) return
          field.onChange(f)
          field.onBlur()
          setTimeout(() => trigger(name), 0)
        }
        const clear = () => { field.onChange(undefined); if (inputRef.current) inputRef.current.value = ''; setTimeout(() => trigger(name), 0) }
        return (
          <FormItem>
            <div className="flex items-end justify-between gap-3"><FormLabel>{label}</FormLabel><Meta required={required} optional={optional} /></div>
            <FormControl>
              <input ref={inputRef} type="file" accept="image/png,image/jpeg" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
            </FormControl>
            {file && preview ? (
              <div className="flex items-center gap-4 rounded-2xl border border-input bg-white p-3 shadow-sm animate-in fade-in zoom-in-95 duration-300">
                <img src={preview} alt="" className={cn('shrink-0 object-cover shadow-md', shape === 'avatar' ? 'size-16 rounded-full' : 'h-20 w-14 rounded-md')} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{kb(file.size)} · {file.type.replace('image/', '').toUpperCase()}</p>
                </div>
                <button type="button" onClick={() => inputRef.current?.click()} className="rounded-full px-3 py-1.5 text-xs font-semibold text-muted-foreground transition hover:bg-secondary hover:text-foreground">Replace</button>
                <button type="button" onClick={clear} aria-label="Remove file" className="grid size-9 place-items-center rounded-full text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"><Trash2 className="size-4" /></button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
                onDragLeave={() => setDrag(false)}
                onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files?.[0]) }}
                className={cn(
                  'group flex w-full items-center gap-4 rounded-2xl border-2 border-dashed bg-white/60 p-4 text-left transition-all duration-300 hover:border-primary/60 hover:bg-accent/60 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/20',
                  drag ? 'scale-[1.01] border-primary bg-accent' : 'border-input',
                  fieldState.error && 'border-destructive/60',
                )}
              >
                <span className={cn('grid shrink-0 place-items-center bg-secondary text-muted-foreground transition-all duration-300 group-hover:bg-primary group-hover:text-white', shape === 'avatar' ? 'size-14 rounded-full' : 'size-14 rounded-xl')}>
                  {drag ? <UploadCloud className="size-6" /> : <Icon className="size-6" />}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{title}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">{hint}</span>
                </span>
              </button>
            )}
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Website style picker (image cards) + live preview panel              */
/* ------------------------------------------------------------------ */
export function StylePicker() {
  const { control, setValue } = useFormContext()
  const { templates } = useOffers()
  const value = useWatch({ control, name: 'style' })
  const live = templates.filter((s) => s.status === 'live')
  const selected = live.find((s) => s.id === value)
  // A saved form can name a template that is no longer offered.
  useEffect(() => { if (value && !selected) setValue('style', undefined) }, [value, selected, setValue])
  return (
    <FormField
      control={control}
      name="style"
      render={({ field }) => (
        <FormItem className="space-y-4">
          <div className="flex items-end justify-between gap-3">
            <FormLabel>Which website style do you want?</FormLabel>
            <Meta required />
          </div>
          <FormControl>
            <RadioGroup value={field.value ?? ''} onValueChange={(v) => { field.onChange(v); field.onBlur() }} className="grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {templates.map((s) => {
                const on = value === s.id
                const isSoon = s.status !== 'live'
                return (
                  <RadioGroupItem
                    key={s.id}
                    value={s.id}
                    disabled={isSoon}
                    ref={s.id === live[0]?.id ? field.ref : undefined}
                    aria-label={`${s.name} - ${isSoon ? 'coming soon' : s.blurb}`}
                    className={cn(
                      'group relative flex flex-col overflow-hidden rounded-2xl border bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:ring-4 focus-visible:ring-ring/25',
                      on ? 'border-primary ring-2 ring-primary shadow-xl shadow-primary/10' : 'border-input hover:border-foreground/30',
                      isSoon && 'pointer-events-none opacity-60',
                    )}
                  >
                    <span className="relative block aspect-[4/3] overflow-hidden bg-secondary">
                      <img src={s.image.src} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <span className={cn('absolute right-2 top-2 grid size-6 place-items-center rounded-full bg-primary text-white shadow-lg transition-all duration-300', on ? 'scale-100 opacity-100' : 'scale-50 opacity-0')}><Check className="size-3.5" strokeWidth={3} /></span>
                    </span>
                    <span className="block px-3 py-3">
                      <span className="block text-sm font-bold text-foreground">{s.name}</span>
                      <span className="block text-[11px] leading-snug text-muted-foreground">{isSoon ? 'Coming soon' : s.blurb}</span>
                    </span>
                  </RadioGroupItem>
                )
              })}
            </RadioGroup>
          </FormControl>
          <FormMessage />

          <div className={cn('grid overflow-hidden transition-all duration-500', selected ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
            <div className="min-h-0">
              {selected && (
                <div key={selected.id} className="grid gap-5 rounded-2xl border border-input bg-white p-4 shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-500 md:grid-cols-[1.15fr_1fr] md:p-5">
                  <div className="overflow-hidden rounded-xl border border-input bg-secondary"><img src={selected.image.src} alt={`${selected.name} template preview`} className="aspect-[16/10] size-full object-cover" /></div>
                  <div className="flex flex-col justify-center">
                    <span className="text-[11px] font-semibold uppercase tracking-[.18em] text-primary">Your preview</span>
                    <h4 className="mt-1 font-serif text-2xl">{selected.name} <span className="text-muted-foreground">· {selected.blurb}</span></h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground"><b className="text-foreground">Best for:</b> {selected.best}</p>
                    <div className="mt-3 flex gap-2">{selected.colors.map((c) => <span key={c} className="size-7 rounded-full border border-black/10 shadow-inner" style={{ background: c }} />)}</div>
                    <a href={selected.demo} target="_blank" rel="noopener" className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary hover:underline">Open the live template <ExternalLink className="size-3.5" /></a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </FormItem>
      )}
    />
  )
}
