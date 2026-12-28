/* The networks a social media icon can stand for. Their pictures are in components/layout/BrandIcons.jsx. */

/** id: [name, the hosts of its addresses] */
export const NETWORKS = {
  instagram: ['Instagram', 'instagram.com'],
  facebook: ['Facebook', 'facebook.com', 'fb.com', 'fb.me'],
  x: ['X (Twitter)', 'x.com', 'twitter.com'],
  linkedin: ['LinkedIn', 'linkedin.com', 'lnkd.in'],
  youtube: ['YouTube', 'youtube.com', 'youtu.be'],
  tiktok: ['TikTok', 'tiktok.com'],
  pinterest: ['Pinterest', 'pinterest.com', 'pin.it'],
  threads: ['Threads', 'threads.net', 'threads.com'],
  bluesky: ['Bluesky', 'bsky.app'],
  goodreads: ['Goodreads', 'goodreads.com'],
  bookbub: ['BookBub', 'bookbub.com'],
  amazon: ['Amazon', 'amazon.com', 'amazon.co.uk', 'amazon.ca', 'amazon.de', 'amzn.to'],
  substack: ['Substack', 'substack.com'],
  medium: ['Medium', 'medium.com'],
  whatsapp: ['WhatsApp', 'whatsapp.com', 'wa.me'],
  telegram: ['Telegram', 'telegram.me', 't.me'],
  discord: ['Discord', 'discord.com', 'discord.gg'],
  reddit: ['Reddit', 'reddit.com'],
  spotify: ['Spotify', 'spotify.com'],
  applepodcasts: ['Apple Podcasts', 'podcasts.apple.com'],
  patreon: ['Patreon', 'patreon.com'],
  snapchat: ['Snapchat', 'snapchat.com'],
  other: ['Another website'],
}

/** "instagram.com/me" -> "https://instagram.com/me"; anything else stays as it is. */
export const withHttps = (address) => (/^[\w-]+(\.[\w-]+)+([/?#]|$)/.test(address.trim()) ? `https://${address.trim()}` : address.trim())

/** Which network an address belongs to, or null. */
export function networkOf(address) {
  let host
  try { host = new URL(withHttps(address)).hostname.toLowerCase() } catch { return null }
  return Object.keys(NETWORKS).find((id) => NETWORKS[id].slice(1).some((own) => host === own || host.endsWith(`.${own}`))) ?? null
}

export const socialName = ({ network, name }) => name || (NETWORKS[network] ?? NETWORKS.other)[0]
