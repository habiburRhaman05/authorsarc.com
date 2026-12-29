import { CreditCard, PanelsTopLeft, ShieldCheck, Users } from 'lucide-react'
import { ago } from '@/components/dashboard/kit'
import { useStaff } from '../AdminShell'

export const AREAS = { website: ['Website', PanelsTopLeft], plans: ['Plans', CreditCard], authors: ['Authors', Users], team: ['Team', ShieldCheck] }

/** What happened, as the end of the sentence "Paul …". t: what it was done to. */
const DONE = {
  'content.published': (t) => <>published {t}</>,
  'page.created': (t) => <>made the page {t}</>,
  'page.offline': (t) => <>took {t} offline</>,
  'page.trashed': (t) => <>moved the page {t} to the trash</>,
  'page.restored': (t) => <>brought back the page {t}</>,
  'media.added': (t) => <>added {t} to the media</>,
  'media.removed': (t) => <>removed {t} from the media</>,
  'media.restored': (t) => <>brought back {t}</>,
  'plan_link.saved': (t) => <>saved the payment link of {t}</>,
  'plan_link.removed': (t) => <>removed the payment link of {t}</>,
  'author.login_link': (t) => <>made a login link for {t}</>,
  'author.build_retried': (t) => <>restarted the website build of {t}</>,
  'author.payment_linked': (t) => <>connected a payment to {t}</>,
  'author.synced': (t) => <>synced {t}</>,
  'author.activated': (t) => <>activated {t}</>,
  'author.access_changed': (t) => <>changed the access of {t}</>,
  'author.deactivated': (t) => <>deactivated {t}</>,
  'author.login_off': (t) => <>switched off the login of {t}</>,
  'author.login_on': (t) => <>switched on the login of {t}</>,
  'team.invited': (t) => <>invited {t}</>,
  'team.link': (t) => <>made a new invitation link for {t}</>,
  'team.changed': (t) => <>changed the role or name of {t}</>,
  'team.login_off': (t) => <>switched off the login of {t}</>,
  'team.login_on': (t) => <>switched on the login of {t}</>,
  'team.invite_cancelled': (t) => <>cancelled the invitation of {t}</>,
}

/** One line per thing that was done. nameOf(key): what a page is called; clock: the time of day instead of "3 min ago". */
export function ActivityList({ items, nameOf, clock }) {
  const { user } = useStaff()
  return (
    <ul className="divide-y divide-sand/70">
      {items.map((item) => {
        const Icon = AREAS[item.area][1]
        const target = <b className="font-semibold text-ink">{item.action === 'content.published' ? nameOf(item.target) : item.target || 'something'}</b>
        return (
          <li key={item.id} className="flex items-start gap-3 px-5 py-3 text-sm sm:px-6">
            <Icon aria-label={AREAS[item.area][0]} className="mt-0.5 size-4 shrink-0 text-ink/35" />
            <p className="min-w-0 flex-1 text-muted-foreground [overflow-wrap:anywhere]"><span className="text-ink">{item.email === user.email ? 'You' : item.email}</span> {DONE[item.action]?.(target) ?? <>{item.action.replace(/[._]/g, ' ')} {target}</>}</p>
            <time dateTime={item.at} title={new Date(item.at).toLocaleString()} className="shrink-0 pt-px text-xs text-muted-foreground">{clock ? new Date(item.at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : ago(item.at)}</time>
          </li>
        )
      })}
    </ul>
  )
}
