import { image, long, rows, text, toggle } from './fields'

/*
 * What authors say, managed under /admin/dashboard/content/reviews. The lists start empty on purpose: only real
 * words of real authors belong here, and a part of the website with nothing in it is not shown.
 */

/** Where a video plays from: { type: 'youtube' | 'vimeo' | 'file', src, hash }. null when the address is no video. */
export function videoOf(address) {
  const url = address.trim()
  const youtube = /^(?:https?:\/\/)?(?:www\.|m\.|music\.)?(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:\S*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})(?![\w-])/i.exec(url)
  if (youtube) return { type: 'youtube', src: youtube[1] }
  const vimeo = /^(?:https?:\/\/)?(?:www\.|player\.)?vimeo\.com\/(?:video\/|channels\/[\w-]+\/|showcase\/\d+\/video\/)?(\d{6,12})(?:\/([0-9a-f]{6,20})|\?(?:\S*&)?h=([0-9a-f]{6,20}))?(?![\w])/i.exec(url)
  if (vimeo) return { type: 'vimeo', src: vimeo[1], hash: vimeo[2] ?? vimeo[3] ?? '' }
  return /^(\/(?!\/)|https?:\/\/)\S+\.(mp4|webm)([?#]\S*)?$/i.test(url) ? { type: 'file', src: url } : null
}

export const youtubeCover = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`

/** The pages a video can show on. Written reviews are on the Reviews page only. */
export const REVIEW_PAGES = { onHome: 'Home page', onReviews: 'Reviews page' }
const SHOW = { show: toggle('Show on the website', true) }
const PLACES = { ...SHOW, onHome: toggle('Home page', true), onReviews: toggle('Reviews page', true) }

export const VIDEO = {
  id: text('Id', ''),
  url: text('Video', '', { required: true, problem: (v) => (v && !videoOf(v) ? 'Please use a YouTube or Vimeo link, or choose a video from your media.' : '') }),
  name: text('Name', '', { required: true }),
  role: text('Who they are', ''),
  quote: long('In one sentence', ''),
  cover: image('Cover picture', { src: '', alt: '' }, { problem: (v, row) => (!v.src && videoOf(row.url)?.type === 'vimeo' ? 'A Vimeo video needs a cover picture.' : '') }),
  /** Which part of the cover stays visible when it is cropped. */
  focus: text('Focus', '50% 50%'),
  upright: toggle('Filmed upright, on a phone', false),
  ...PLACES,
}

export const WRITTEN = {
  id: text('Id', ''),
  quote: long('What they say', '', { required: true }),
  name: text('Name', '', { required: true }),
  role: text('Who they are', ''),
  photo: image('Photo', { src: '', alt: '' }),
  /** '1' to '5', or '' for no stars. */
  stars: text('Stars', '5'),
  ...SHOW,
}

export const REVIEWS = {
  title: 'Reviews & videos', path: '/reviews',
  desc: 'What authors say about you, on your home page and your Reviews page.',
  original: { title: 'Empty', note: 'No reviews and no videos', live: 'No reviews are published yet.' },
  sections: {
    videos: { title: 'Videos', fields: { list: rows('Videos', VIDEO, [], { item: 'video', max: 60 }) } },
    written: { title: 'Written reviews', fields: { list: rows('Written reviews', WRITTEN, [], { item: 'review', max: 60 }) } },
  },
}

/** A video as the website needs it. */
const storyOf = ({ id, name, role, quote, url, cover, focus, upright, onHome, onReviews }) => {
  const video = videoOf(url)
  return video && { id, name, role, quote, onHome, onReviews, video: { ...video, poster: cover.src || (video.type === 'youtube' ? youtubeCover(video.src) : ''), focus: cover.src ? focus : '', vertical: upright } }
}

/** Runs on the server, so what is hidden never reaches a visitor's browser. */
export const visibleReviews = ({ videos, written }) => {
  return { videos: videos.list.filter((v) => v.show && (v.onHome || v.onReviews)).map(storyOf).filter(Boolean), written: written.list.filter((r) => r.show) }
}
