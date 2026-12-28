import { PLAN_LEVELS } from '@/content/pricing'
import { templateId } from '@/content/templates'

/* What GoHighLevel has on sale, in words. plans: from fetchAdminPlans. */

/** Why visitors do not see a card with this level of plans, or ''. */
export function whyNotOnSale(plans, level) {
  const mine = plans.filter((p) => p.tier === level)
  const name = PLAN_LEVELS[level]
  if (mine.some((p) => p.onSale)) return ''
  if (mine.length === 0) return `GoHighLevel has no ${name} plan yet.`
  if (!mine.some((p) => p.paymentUrl)) return `${name} has no payment link yet.`
  return `${name} is still switched off on the server.`
}

export const priceText = (price) => [price.month && `${price.month.label} a month`, price.year && `${price.year.label} a year`, price.trialDays > 0 && `${price.trialDays}-day free trial`].filter(Boolean).join(', ')

/** Why authors cannot buy a template yet, or ''. */
export function whyNotSold(plans, id) {
  const mine = plans.filter((p) => templateId(p.style) === id)
  if (mine.some((p) => p.onSale)) return ''
  return mine.length === 0 ? 'No plan in GoHighLevel yet, so authors cannot buy it.' : 'Its plan has no payment link yet, so authors cannot buy it.'
}
