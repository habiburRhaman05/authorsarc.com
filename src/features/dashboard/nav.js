import { BookOpen, Globe, LayoutDashboard, Settings2, UserRound, Users } from 'lucide-react'
import { PREMIUM } from './pages/PremiumPage'

// [group label, [[id, icon, label]]]
export const NAV = [
  ['', [['overview', LayoutDashboard, 'Overview']]],
  ['Content', [['author', UserRound, 'Author profile'], ['books', BookOpen, 'Books']]],
  ['Website', [['website', Globe, 'Website']]],
  ['Readers', [['fans', Users, 'Fans']]],
  // Momentum plan areas: locked for Foundation (the server refuses them too, see PremiumPage).
  ['Momentum', PREMIUM.map((f) => [f.id, f.icon, f.label])],
  ['', [['account', Settings2, 'Account']]],
]
export const PREMIUM_IDS = new Set(PREMIUM.map((f) => f.id))
export const PAGES = NAV.flatMap(([, items]) => items)
export const ALIASES = { conversations: 'inbox' }
