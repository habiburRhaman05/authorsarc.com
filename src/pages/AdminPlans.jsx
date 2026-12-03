import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { adminDeleteLink, adminPlans, adminSetLink } from '@/lib/api'

export default function AdminPlans() {
  const [key, setKey] = useState(sessionStorage.getItem('ac-admin') || '')
  const [data, setData] = useState(null)
  const [drafts, setDrafts] = useState({})

  const load = async (k = key) => {
    try { const d = await adminPlans(k); sessionStorage.setItem('ac-admin', k); setData(d.plans ?? d) }
    catch (e) { toast.error(e.status === 401 ? 'Wrong admin key' : e.message) }
  }
  const save = async (p, interval, url) => {
    try { await adminSetLink(key, p.id, interval, url); toast.success('Link saved'); load() } catch (e) { toast.error(e.message) }
  }
  const remove = async (p, interval) => {
    try { await adminDeleteLink(key, p.id, interval); toast.success('Link removed'); load() } catch (e) { toast.error(e.message) }
  }

  return (
    <main className="mx-auto min-h-screen max-w-4xl bg-paper px-4 py-12">
      <h1 className="font-serif text-3xl">Plan payment links</h1>
      <div className="mt-5 flex gap-2">
        <input type="password" value={key} onChange={(e) => setKey(e.target.value)} placeholder="Admin key" className="flex-1 rounded-lg border border-sand bg-white px-3 py-2" />
        <Button onClick={() => load()}>Load</Button>
      </div>
      <div className="mt-8 space-y-6">
        {(data || []).map((p) => (
          <section key={p.id} className="rounded-2xl border border-sand bg-white p-5">
            <h2 className="font-serif text-xl">{p.name}</h2>
            <p className="font-mono text-xs text-muted-foreground">{p.id}</p>
            {['month', 'year'].map((interval) => {
              const price = p.prices.find((x) => x.interval === interval)
              const id = `${p.id}:${interval}`
              const current = price?.paymentUrl?.split('?')[0] || ''
              return (
                <div key={interval} className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="w-40 text-sm font-semibold">{interval === 'month' ? 'Monthly' : 'Yearly'} {price ? `(${price.label})` : '(no price)'}</span>
                  <input
                    value={drafts[id] ?? current}
                    onChange={(e) => setDrafts({ ...drafts, [id]: e.target.value })}
                    placeholder="Payment link URL or just its id"
                    className="min-w-0 flex-1 rounded-lg border border-sand px-3 py-1.5 text-sm"
                  />
                  <Button size="sm" onClick={() => save(p, interval, (drafts[id] ?? current).trim())}>Save</Button>
                  {current && <Button size="sm" variant="outline" onClick={() => remove(p, interval)}>Remove</Button>}
                </div>
              )
            })}
          </section>
        ))}
      </div>
    </main>
  )
}
