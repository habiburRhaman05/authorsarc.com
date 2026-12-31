import { Section } from '@/components/dashboard/kit'
import Logo from '@/components/layout/Logo'
import { SettingsProvider } from '@/content/ContentProvider'
import PictureField from '../content/PictureField'

/** Logo and browser icon, with a look at where they show. */
export default function BrandTab({ editor }) {
  const { fields } = editor.page.sections.brand
  const { brand } = editor.values
  return (
    <>
      <Section title="Logo and icon" bodyClass="space-y-4">
        {Object.entries(fields).map(([name, field]) => <PictureField key={name} field={field} value={brand[name]} dark={name === 'logoDark'} onChange={(value) => editor.setField('brand', name, value)} />)}
      </Section>
      <div>
        <p className="mb-3 text-[13px] font-semibold text-ink">On your website</p>
        <SettingsProvider value={editor.values}>
          <div className="grid gap-4 sm:grid-cols-3">
            <Place label="Menu"><div className="grid h-28 place-items-center bg-white"><Logo className="h-11" /></div></Place>
            <Place label="Footer"><div className="grid h-28 place-items-center bg-ink"><span className="bg-black px-2 py-1.5"><Logo onDark className="h-10" /></span></div></Place>
            <Place label="Browser tab">
              <div className="flex h-28 items-end bg-[#DEE1E6] px-4">
                <div className="flex h-11 w-full max-w-[240px] items-center gap-2.5 rounded-t-xl bg-white px-3.5 font-sans text-[13px] text-ink"><img src={brand.icon.src || '/icon-coral.svg'} alt="" className="size-4 shrink-0 object-contain" /><span className="truncate">AuthorsARC - You wrote the book.</span></div>
              </div>
            </Place>
          </div>
        </SettingsProvider>
      </div>
    </>
  )
}

const Place = ({ label, children }) => <figure className="overflow-hidden rounded-2xl border border-sand">{children}<figcaption className="border-t border-sand bg-white px-4 py-2.5 text-xs font-medium text-muted-foreground">{label}</figcaption></figure>
