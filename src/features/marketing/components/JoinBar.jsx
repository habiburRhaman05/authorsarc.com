import { InkFill } from '@/components/brand/ButtonEffects'
import { useSettings } from '@/content/ContentProvider'
import { Rich } from '@/content/Rich'
import { useJoin } from '@/features/marketing/useJoin'

const INPUT = 'h-[50px] w-full rounded-full border border-ink/10 bg-white px-5 text-[16px] text-ink placeholder:text-ink/60 focus:border-rust focus:outline-none focus:ring-2 focus:ring-rust/25 sm:h-[54px]'

/** The short sign-up for the email list above the footer. Not on a page that already has the big one (type "join"). Texts: Site settings → Footer. */
export default function JoinBar({ parts = [] }) {
  const { join: c } = useSettings()
  const { done, busy, error, submit } = useJoin()
  if (!c.show || parts.some((part) => part.type === 'join')) return null
  return (
    <section aria-label="Join the email list" className="bg-[#FFE0D3] px-5 py-10 text-ink md:py-14">
      <div className="mx-auto grid max-w-6xl items-center gap-5 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
        {done ? (
          <div role="status" className="lg:col-span-2 lg:text-center">
            <h2 className="font-serif text-[25px] font-semibold leading-tight sm:text-[32px]">{c.doneHeading}</h2>
            <p className="mt-2 text-[16px] leading-[1.5] text-ink/75 sm:text-[17px]">{c.doneText}</p>
          </div>
        ) : (
          <>
            <div>
              <h2 className="font-serif text-[25px] font-semibold leading-tight sm:text-[32px]"><Rich mark="italic text-rustdeep">{c.heading}</Rich></h2>
              <p className="mt-2 text-[16px] leading-[1.5] text-ink/75 sm:text-[17px]">{c.text}</p>
            </div>
            <div>
              <form onSubmit={submit} className="grid gap-2.5 sm:grid-cols-[1fr_1.15fr_auto]">
                <input required name="name" autoComplete="name" aria-label="Your name" placeholder="Your name" maxLength={80} className={INPUT} />
                <input required type="email" name="email" autoComplete="email" aria-label="Email" placeholder="your@email.com" maxLength={200} className={INPUT} />
                <button disabled={busy} className="btn-ink w-full whitespace-nowrap font-serif text-[16px] font-semibold disabled:opacity-60"><InkFill>{busy ? 'Joining…' : c.button}</InkFill></button>
              </form>
              {error && <p role="alert" className="mt-3 text-[14px] font-medium text-red-800">{error}</p>}
              {c.note && <p className="mt-3 text-[13.5px] text-ink/70">{c.note}</p>}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
