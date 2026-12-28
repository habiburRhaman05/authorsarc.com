'use client'

import { AtSign, Lightbulb, UserRound } from 'lucide-react'
import { PageHeader, Section, SubTabs, Tip, TwoCol } from '@/components/dashboard/kit'
import { SiteField, SiteGate, useSite } from '@/features/dashboard/components/site'

const TABS = [['profile', 'Profile'], ['extras', 'Photos & extras'], ['social', 'Social links'], ['contact', 'Agency & press']]
const SOCIAL = ['Social Website', 'Social Instagram', 'Social Facebook', 'Social X', 'Social TikTok', 'Social YouTube', 'Social Goodreads']

/** How the author card looks on the site, updated while typing. */
function ProfilePreview() {
  const { vals } = useSite()
  const name = vals['Author Name'] || 'Your name'
  return (
    <div className="overflow-hidden rounded-2xl border border-sand bg-white">
      <p className="border-b border-sand px-5 py-3 text-xs font-semibold text-muted-foreground">Preview</p>
      <div className="p-5">
        <div className="flex items-center gap-4">
          {vals['Author Photo Url']
            ? <img src={vals['Author Photo Url']} alt="" className="size-16 shrink-0 rounded-full object-cover object-top ring-4 ring-[#F6F1E8]" />
            : <span className="grid size-16 shrink-0 place-items-center rounded-full bg-[#F6F1E8] text-muted-foreground"><UserRound className="size-6" /></span>}
          <div className="min-w-0">
            <p className="truncate font-serif text-xl leading-tight">{name}</p>
            {vals['Author Tagline'] && <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{vals['Author Tagline']}</p>}
          </div>
        </div>
        <p className="mt-4 line-clamp-5 text-sm leading-relaxed text-ink/80">{vals['Author Bio Short'] || <span className="italic text-muted-foreground">Your short bio shows here.</span>}</p>
      </div>
    </div>
  )
}

export default function AuthorPage({ sub, setSub }) {
  const tab = TABS.some((t) => t[0] === sub) ? sub : 'profile'
  return (
    <>
      <PageHeader title="Author profile" desc="Who you are, as readers see it on your website.">
        <SubTabs items={TABS} value={tab} onChange={setSub} />
      </PageHeader>
      <SiteGate>
        {tab === 'profile' && (
          <TwoCol aside={<><ProfilePreview /><Tip icon={Lightbulb} title="Writing a bio that works">
            <p>Write in the third person for the full bio, and keep the short bio to two or three sentences.</p>
            <p>Mention your genre and one thing readers love about your books.</p>
          </Tip></>}>
            <Section title="About you" desc="Shown on your home page and About the Author page.">
              <div className="grid gap-5 md:grid-cols-2">
                <SiteField label="Author Name" />
                <SiteField label="Author Tagline" />
                <SiteField label="Author Bio Short" className="md:col-span-2" />
                <SiteField label="Author Bio Long" className="md:col-span-2" />
              </div>
            </Section>
            <Section title="Your photo" desc="A friendly, well-lit portrait builds trust.">
              <SiteField label="Author Photo Url" />
            </Section>
          </TwoCol>
        )}
        {tab === 'extras' && (
          <TwoCol aside={<Tip icon={Lightbulb} title="Small details, big effect"><p>A fun fact and a photo from an event make your About page feel personal. Both are optional.</p></Tip>}>
            <Section title="Extras" desc="Optional details some templates show.">
              <div className="space-y-5">
                <SiteField label="Author Fun Fact" />
                <SiteField label="Author Event Photo Url" />
              </div>
            </Section>
          </TwoCol>
        )}
        {tab === 'social' && (
          <TwoCol aside={<Tip icon={AtSign} title="Handle or link, both work"><p>Type <b>@yourname</b> or paste the full link. We turn it into a proper https link for you.</p><p>Leave a field empty and its icon is hidden on your site.</p></Tip>}>
            <Section title="Social links" desc="Icons in your website footer and contact page.">
              <div className="grid gap-5 md:grid-cols-2">{SOCIAL.map((l) => <SiteField key={l} label={l} />)}</div>
            </Section>
          </TwoCol>
        )}
        {tab === 'contact' && (
          <TwoCol aside={<Tip icon={Lightbulb} title="Where this shows"><p>These appear in the footer of your site under “Inquiries”. Leave them empty to hide them.</p></Tip>}>
            <Section title="Agency & press" desc="For publishers, rights and media requests.">
              <div className="grid gap-5 md:grid-cols-2">
                <SiteField label="Agency Name" className="md:col-span-2" />
                <SiteField label="Agency Email" />
                <SiteField label="Press Email" />
              </div>
            </Section>
          </TwoCol>
        )}
      </SiteGate>
    </>
  )
}
