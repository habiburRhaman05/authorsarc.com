import { Toggle } from '@/components/dashboard/kit'

/** On which pages an item shows. pages: { onHome: 'Home page' }; the keys are switches of the item. */
export default function Places({ pages, form, set, error }) {
  return (
    <fieldset data-problem={error ? '' : undefined}>
      <legend className="mb-1.5 text-[13px] font-semibold text-ink">Where it shows</legend>
      <div className="divide-y divide-sand/70 rounded-xl border border-[#E3D8C6] px-4">
        {Object.entries(pages).map(([key, label]) => (
          <div key={key} className="flex items-center justify-between gap-4 py-3 text-sm text-ink">{label}<Toggle checked={form[key]} onChange={(on) => set({ [key]: on })} label={`Show on the ${label}`} /></div>
        ))}
      </div>
      {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
    </fieldset>
  )
}
