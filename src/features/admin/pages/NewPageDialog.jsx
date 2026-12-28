import { useState } from 'react'
import { Btn, Dialog, Field, TextInput } from '@/components/dashboard/kit'
import { checker, mapFields } from '@/content/fields'
import { DETAILS, slugOf } from '@/content/ownPage'
import { freshBlock } from '@/content/page'
import { useNavigate } from '@/lib/router'
import { cn } from '@/lib/utils'
import { createPage } from '../api'
import { ADMIN_HOME } from '../nav'

/** What a new page starts with: sections from content/blocks.js, [type, what differs from its example words]. */
const STARTS = {
  text: { title: 'Text page', about: 'Terms, policies, information', sections: (name) => [['top', { heading: name }], ['text', { text: 'Write your text here.' }]] },
  offer: { title: 'Landing page', about: 'An offer, an event, a service', sections: (name) => [['top', { heading: name, text: 'Say in a sentence what this page is about.', button: 'Build My Author Site' }], ['cards'], ['steps'], ['banner']] },
  empty: { title: 'Empty', about: 'Add your own sections', sections: () => [] },
}

export default function NewPageDialog({ onClose }) {
  const [title, setTitle] = useState('')
  const [ownSlug, setOwnSlug] = useState(null) // null: made from the name
  const [start, setStart] = useState('text')
  const [problems, setProblems] = useState({})
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  const slug = ownSlug ?? slugOf(title)

  const submit = async (e) => {
    e.preventDefault()
    const { out, check } = checker()
    check(DETAILS.title, title, 'title')
    check(DETAILS.slug, slug, 'slug')
    setProblems(out)
    if (Object.keys(out).length > 0) return
    setBusy(true)
    try {
      const layout = STARTS[start].sections(title.trim()).map(([type, texts], i) => ({ id: `start${i + 1}`, type, data: { ...freshBlock(type), ...texts } }))
      const { id } = await createPage({ page: { ...mapFields(DETAILS, (f) => f.value), title: title.trim(), slug }, layout })
      navigate(`${ADMIN_HOME}/content/${id}`)
    } catch (err) {
      setProblems({ [err.data?.code === 'address_taken' ? 'slug' : 'title']: err.message })
      setBusy(false)
    }
  }

  return (
    <Dialog open onClose={onClose} title="New page" className="max-w-lg"
      footer={<><Btn onClick={onClose}>Cancel</Btn><Btn variant="primary" type="submit" form="new-page" loading={busy}>Create page</Btn></>}>
      <form id="new-page" noValidate onSubmit={submit} className="space-y-5">
        <Field label="Name" required error={problems.title}>{(id) => <TextInput id={id} autoFocus maxLength={80} placeholder="Terms of Service" error={problems.title} value={title} onChange={(e) => { setTitle(e.target.value); setProblems({}) }} />}</Field>
        <Field label="Address" required error={problems.slug} hint={slug ? `Visitors open it at your website address, then /${slug}` : 'Made from the name. You can change it.'}>
          {(id) => <TextInput id={id} maxLength={60} error={problems.slug} value={slug} onChange={(e) => { setOwnSlug(e.target.value.toLowerCase().replace(/\s+/g, '-')); setProblems({}) }} />}
        </Field>
        <fieldset>
          <legend className="mb-1.5 text-[13px] font-semibold text-ink">Start with</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {Object.entries(STARTS).map(([key, { title: name, about }]) => (
              <label key={key} className={cn('cursor-pointer rounded-xl border p-3 transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-primary/20', start === key ? 'border-primary bg-primary/[.04]' : 'border-[#E3D8C6] hover:border-ink/30')}>
                <input type="radio" name="start" checked={start === key} onChange={() => setStart(key)} className="sr-only" />
                <span className="block text-sm font-semibold text-ink">{name}</span>
                <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{about}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </form>
    </Dialog>
  )
}
