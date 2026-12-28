import { SITE_PAGES } from '@/content/pages'
import { isOwnPage } from '@/content/ownPage'
import { CircleQuestionMark, CreditCard, Files, History, Images, LayoutDashboard, LayoutTemplate, MessageSquareQuote, PanelsTopLeft, SearchCheck, Settings2, ShieldCheck, Trash2, Users } from 'lucide-react'

export const ADMIN_HOME = '/admin/dashboard'

const isPage = (key = '') => Object.hasOwn(SITE_PAGES, key) || isOwnPage(key)

/** The admin menu. An item shows only when the login has its permission; the server checks the same permission. also(section): other pages it stands for. */
export const ADMIN_NAV = [
  { label: '', items: [{ id: 'overview', path: '', icon: LayoutDashboard, label: 'Overview' }] },
  { label: 'Business', items: [
    { id: 'authors', path: '/authors', icon: Users, label: 'Authors', permission: 'authors.view' },
    { id: 'plans', path: '/content/pricing', icon: CreditCard, label: 'Plans & pricing', permission: 'plans' },
  ] },
  { label: 'Website', items: [
    { id: 'pages', path: '/pages', icon: Files, label: 'Pages', permission: 'content', also: (section) => isPage(section.split('/content/')[1]) },
    { id: 'reviews', path: '/content/reviews', icon: MessageSquareQuote, label: 'Reviews & videos', permission: 'content' },
    { id: 'faqs', path: '/content/faqs', icon: CircleQuestionMark, label: 'Questions & answers', permission: 'content' },
    { id: 'templates', path: '/content/templates', icon: LayoutTemplate, label: 'Templates', permission: 'plans' },
    { id: 'seo', path: '/content/seo', icon: SearchCheck, label: 'Search & sharing', permission: 'content' },
    { id: 'media', path: '/media', icon: Images, label: 'Media', permission: 'content' },
    { id: 'settings', path: '/content/settings', icon: PanelsTopLeft, label: 'Site settings', permission: 'content' },
    { id: 'trash', path: '/trash', icon: Trash2, label: 'Trash', permission: 'content' },
  ] },
  { label: 'Settings', items: [
    { id: 'activity', path: '/activity', icon: History, label: 'Activity' },
    { id: 'team', path: '/team', icon: ShieldCheck, label: 'Team & roles', permission: 'team' },
    { id: 'account', path: '/account', icon: Settings2, label: 'My account' },
  ] },
]

export const ROLES = {
  owner: { label: 'Owner', tone: 'coral', desc: 'Everything, including the team and its roles.' },
  admin: { label: 'Admin', tone: 'gold', desc: 'Authors, access, plans, payment links and the website. Cannot manage the team.' },
  editor: { label: 'Editor', tone: 'green', desc: 'Edits the website: texts, pictures, reviews, questions, search and site settings. Sees no authors and no plans.' },
  support: { label: 'Support', tone: 'blue', desc: 'Sees authors, sends login links and restarts builds. Cannot change plans or access.' },
}
