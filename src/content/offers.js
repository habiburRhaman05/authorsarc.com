import { templateId } from './templates'

/* What can be bought: the edited cards and templates joined with the prices from GHL. */

/** What a level of plans costs: { month: { amount, label }, year, trialDays }, or null when nothing of it is on sale. */
export function priceOf(plans, level) {
  const mine = plans.filter((p) => p.tier === level)
  // Each template has its own GHL plan; should one of them differ, the price most of them have is shown.
  const usual = (interval) => {
    const seen = new Map()
    for (const p of mine) {
      const price = p.prices.find((x) => x.interval === interval && x.paymentUrl)
      if (price) seen.set(price.amount, { amount: price.amount, label: price.label.split('/')[0], n: (seen.get(price.amount)?.n ?? 0) + 1 })
    }
    const best = [...seen.values()].sort((a, b) => b.n - a.n || a.amount - b.amount)[0]
    return best ? { amount: best.amount, label: best.label } : null
  }
  const [month, year] = [usual('month'), usual('year')]
  return month || year ? { month, year, trialDays: mine[0].trialDays } : null
}

/** How much cheaper a year is than twelve months, in whole percent. */
export const savingOf = (price) => (price?.month && price.year && price.year.amount < price.month.amount * 12 ? Math.round((1 - price.year.amount / (price.month.amount * 12)) * 100) : 0)

/** The plan cards, add-ons and templates visitors see. plans: null while GHL's prices are not known. */
export function offersOf({ cards, addOns }, { templates }, plans) {
  const shown = cards.list.filter((card) => card.status !== 'hidden').map((card) => ({ ...card, price: card.plan && card.status === 'live' ? priceOf(plans ?? [], card.plan) : null }))
  // A card for something that cannot be bought yet stays away. At least one card is always there, if need be without its price.
  const ready = shown.filter((card) => card.status === 'soon' || !card.plan || card.price)
  const first = shown.find((card) => card.status === 'live')
  return {
    cards: first && !ready.some((card) => card.status === 'live') ? [first, ...ready] : ready,
    addOns: addOns.list,
    templates: templates.list.filter((t) => t.status !== 'hidden'),
  }
}

/** The plans an author can choose now. Should the lists leave nothing, everything on sale is shown rather than an empty shop. */
export function plansToChoose(plans, { cards, templates }) {
  const isLive = (list, id) => list.some((item) => item.id === id && item.status === 'live')
  const fits = plans.filter((p) => cards.some((card) => card.plan === p.tier && card.status === 'live') && isLive(templates, templateId(p.style)))
  return fits.length > 0 ? fits : plans
}
