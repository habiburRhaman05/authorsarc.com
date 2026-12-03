import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { ExternalLink, Loader2, Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getSession, getSite, saveSite } from '@/lib/api'

const GROUPS = [
  ['About you', ['Author Name', 'Author Tagline', 'Author Bio Short', 'Author Bio Long', 'Author Photo Url']],
  ['Your book', ['Book Title', 'Book Subtitle', 'Book Genre', 'Book Blurb Short', 'Book Description Long', 'Book Highlights', 'Book Cover Url', 'Isbn', 'Amazon Affiliate Url']],
  ['Search & social', ['Meta Description', 'Social Website', 'Social Facebook', 'Social Instagram', 'Social X']],
]
const LONG = new Set(['Author Bio Short', 'Author Bio Long', 'Book Blurb Short', 'Book Description Long', 'Book Highlights', 'Meta Description'])

export default function EditSite() {
  const session = getSession()
  const [orig, setOrig] = useState(null)
  const [vals, setVals] = useState({})
  const [preview, setPreview] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [frameKey, setFrameKey] = useState(0)

  useEffect(() => {
    if (!session?.email) return
    getSite(session).then((d) => {
      const o = Object.fromEntries(d.fields.map((f) => [f.label, f.value]))
      setOrig(o); setVals(o); setPreview(d.previewUrl || '')
    }).catch((e) => setError(e.message))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const changed = useMemo(() => (orig ? Object.fromEntries(Object.entries(vals).filter(([k, v]) => v !== orig[k])) : {}), [vals, orig])
  const dirty = Object.keys(changed).length

  const onSave = async () => {
    setSaving(true)
    try {
      await saveSite(session, changed)
      setOrig(vals)
      setFrameKey((k) => k + 1)
      toast.success('Saved', { description: 'Your website has been updated.' })
    } catch (e) {
      toast.error('Could not save', { description: e.message })
    } finally { setSaving(false) }
  }

  if (!session?.email) return <main className="grid min-h-screen place-items-center"><Link className="underline" to="/get-started">Start here</Link></main>

  return (
    <div className="min-h-screen bg-[#f7f7f8]">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-stone-200 bg-white px-5 py-3">
        <div>
          <h1 className="text-lg font-semibold">Edit your website</h1>
          <p className="text-xs text-stone-500">Change any text, then save - it goes live on your site.</p>
        </div>
        <div className="flex items-center gap-2">
          {preview && <Button asChild variant="outline" size="sm"><a href={preview} target="_blank" rel="noreferrer"><ExternalLink className="size-4" />View site</a></Button>}
          <Button asChild variant="outline" size="sm"><Link to="/dashboard?view=home">Dashboard</Link></Button>
          <Button size="sm" disabled={!dirty || saving} onClick={onSave}>{saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}Save changes{dirty ? ` (${dirty})` : ''}</Button>
        </div>
      </header>
      {error && <p className="p-8 text-center text-red-600">{error}</p>}
      {!orig && !error && <div className="flex justify-center p-16"><Loader2 className="size-6 animate-spin" /></div>}
      {orig && (
        <div className="flex flex-col lg:flex-row">
          <aside className="w-full shrink-0 space-y-8 overflow-y-auto border-r border-stone-200 bg-white p-5 lg:h-[calc(100vh-61px)] lg:w-[420px]">
            {GROUPS.map(([title, labels]) => (
              <section key={title}>
                <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-stone-500">{title}</h2>
                <div className="space-y-4">
                  {labels.map((label) => (
                    <label key={label} className="block text-sm">
                      <span className="mb-1 block font-medium">{label}</span>
                      {LONG.has(label)
                        ? <textarea rows={4} value={vals[label] ?? ''} onChange={(e) => setVals({ ...vals, [label]: e.target.value })} className="w-full rounded-lg border border-stone-300 px-3 py-2" />
                        : <input value={vals[label] ?? ''} onChange={(e) => setVals({ ...vals, [label]: e.target.value })} className="w-full rounded-lg border border-stone-300 px-3 py-2" />}
                    </label>
                  ))}
                </div>
              </section>
            ))}
          </aside>
          <section className="hidden flex-1 p-5 lg:block">
            {preview
              ? <iframe key={frameKey} src={preview} title="Your website" className="h-[calc(100vh-101px)] w-full rounded-xl border border-stone-200 bg-white" />
              : <p className="p-10 text-center text-stone-500">Your preview link will appear here.</p>}
          </section>
        </div>
      )}
    </div>
  )
}
