import { useState } from 'react'
import { faqs } from '../data'

export default function FaqList() {
  const [open, setOpen] = useState(-1)
  return (
    <div className="flex flex-col gap-3 reveal">
      {faqs.map(([q, a], i) => (
        <div key={q} className={'faq-item card !rounded-2xl overflow-hidden' + (open === i ? ' open' : '')}>
          <button className="faq-btn w-full px-6 py-5 flex items-center justify-between gap-4 text-left font-serif text-lg" type="button" onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{q}</span>
            <span className="faq-arrow material-symbols-outlined text-rust transition-transform duration-300">add</span>
          </button>
          <div className="faq-body"><div><p className="px-6 pb-6 text-sm text-stone-600 leading-relaxed">{a}</p></div></div>
        </div>
      ))}
    </div>
  )
}
