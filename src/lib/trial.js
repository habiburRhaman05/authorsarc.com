// Trial countdown from the YYYY-MM-DD end date (the trial ends at the end of that day).
export function trialInfo(billing, now = new Date()) {
  if (!billing?.trialEndsAt || billing.status !== 'trial') return null
  const end = new Date(`${billing.trialEndsAt}T23:59:59`)
  const ms = end - now
  const daysLeft = Math.max(0, Math.ceil(ms / 86400000))
  const start = billing.trialStartAt ? new Date(`${billing.trialStartAt}T00:00:00`) : new Date(end - 14 * 86400000)
  const total = Math.max(1, end - start)
  return { daysLeft, percent: Math.min(100, Math.max(0, Math.round(((total - ms) / total) * 100))), ended: ms <= 0, endsOn: billing.trialEndsAt }
}
