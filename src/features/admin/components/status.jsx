import { Badge } from '@/components/dashboard/kit'

const STATUS = {
  content_ready: ['Site ready', 'green'], building: ['Building', 'blue'], pending_checkout: ['Waiting for payment', 'amber'], error: ['Build error', 'red'],
  trial: ['In trial', 'blue'], active: ['Paying', 'green'], pending: ['Not paid yet', 'amber'], cancelled: ['Cancelled', 'neutral'],
}
const EVENTS = {
  webhook_failed: 'A GHL message failed', build_failed: 'Website build failed', books_sync_failed: 'Books did not reach the website',
  payment_email_reported: 'Paid with another email, please connect the payment', payment_linked: 'Payment connected',
  plan_change_unmatched: 'Plan change without a matching author', duplicate_subaccount: 'Duplicate sub-account',
}
const words = (key) => { const text = key.replace(/_/g, ' '); return text[0].toUpperCase() + text.slice(1) }

export const statusLabel = (key) => STATUS[key]?.[0] ?? words(key)
export const eventLabel = (key) => EVENTS[key] ?? words(key)
export const StatusBadge = ({ value }) => (value ? <Badge tone={STATUS[value]?.[1]}>{statusLabel(value)}</Badge> : <span className="text-muted-foreground">-</span>)
export const TierBadge = ({ tier }) => <Badge tone={tier === 'momentum' ? 'gold' : 'neutral'}>{tier === 'momentum' ? 'Momentum' : 'Foundation'}</Badge>
export const dateTime = (d) => (d ? new Date(d).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : '-')
export const dateOnly = (d) => (d ? new Date(d).toLocaleDateString([], { dateStyle: 'medium' }) : '-')
