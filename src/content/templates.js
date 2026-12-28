import { image, lines, link, long, rows, text } from './fields'

/*
 * The website templates authors choose from, managed under /admin/dashboard/content/templates. The same list feeds the
 * slider on the home page, the sign-up form, the builder and the plan choice.
 */

/** "Quiet Garden" -> "quiet-garden". The id of a template, and how it finds its GHL plan "Basic (Quiet Garden)". */
export const templateId = (name) => name.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40)

export const TEMPLATE = {
  /** Never changes once it is set: authors who chose this template are stored with it. */
  id: text('Id', ''),
  name: text('Name', '', { required: true, problem: (v) => (v && !templateId(v) ? 'Please use letters or numbers.' : '') }),
  blurb: text('In a few words', ''),
  status: text('Status', 'live'),
  image: image('Picture', { src: '', alt: '' }, { problem: (v, t) => (!v.src && t.status !== 'hidden' ? 'Please choose a picture.' : '') }),
  demo: link('Live demo', '', { problem: (v, t) => (v && !/^https:\/\//i.test(v) ? 'Please use a link that starts with https://' : !v && t.status === 'live' ? 'A live template needs its demo.' : '') }),
  best: text('Best for', ''),
  text: long('Description', ''),
  colors: lines('Colours', ['#FAF7F0', '#F05B45', '#191A22']),
  colorsText: text('The colours in words', ''),
  touches: lines('Signature touches', []),
}

export const TEMPLATES = {
  title: 'Templates', path: '/',
  desc: 'The website designs authors choose from: on the home page, at sign-up and when they pick a plan.',
  original: { title: 'Original templates', note: 'The list your website was built with', live: 'Your website shows its original templates.' },
  sections: {
    templates: {
      title: 'Templates',
      fields: {
        list: rows('Templates', TEMPLATE, [
          {
            id: 'classic', name: 'Classic', blurb: 'Timeless & trusted', status: 'live',
            image: { src: '/templates/classic-v2.webp', alt: '' }, demo: 'https://sites.leadconnectorhq.com/preview/qHOjiMwKBmse7iuxWu0C',
            best: 'Historical fiction & narrative nonfiction', text: 'Timeless, warm and bookish - the look of a well-loved hardcover.',
            colors: ['#F3EBDA', '#6E2433', '#1C1A17'], colorsText: 'Parchment, oxblood and ink.',
            touches: ['Gold-foil style accents', 'Clothbound textures', 'Editorial reviews block'],
          },
          {
            id: 'creative', name: 'Creative', blurb: 'Expressive & artistic', status: 'live',
            image: { src: '/templates/creative-v2.webp', alt: '' }, demo: 'https://sites.leadconnectorhq.com/preview/c3aIECRHPaamCzVFAPeJ',
            best: 'Contemporary fiction & essay writers', text: 'Airy whitespace and bold art for authors with an active newsletter.',
            colors: ['#FFFFFF', '#E8553D', '#222222'], colorsText: 'Crisp white with a vivid accent.',
            touches: ['Large cover art', 'Newsletter-first layout', 'Playful hover motion'],
          },
          {
            id: 'minimalist', name: 'Minimalist', blurb: 'Clean & airy', status: 'live',
            image: { src: '/templates/minimalist-v2.webp', alt: '' }, demo: 'https://sites.leadconnectorhq.com/preview/g7RXGuUootZlDDvWu5vi',
            best: 'Memoir, poetry & literary work', text: 'Generous margins and quiet typography so your words take focus.',
            colors: ['#FAFAF7', '#C23A22', '#111111'], colorsText: 'White paper, black ink, one vermilion mark.',
            touches: ['Ultra-clean grid', 'Serif-led typography', 'Distraction-free reading'],
          },
          {
            id: 'modern', name: 'Modern', blurb: 'Clean & friendly', status: 'live',
            image: { src: '/templates/modern.webp', alt: '' }, demo: 'https://sites.leadconnectorhq.com/preview/edX8hTgovJzAeHk1YDh5',
            best: 'Thrillers, sci-fi & techno-fiction', text: 'Deep tones and structured grids that feel cinematic.',
            colors: ['#233F32', '#0F1A14', '#CFE3D6'], colorsText: 'Forest depth with light accents.',
            touches: ['Dark hero banner', 'Rich multimedia blocks', 'Series & trailer sections'],
          },
          {
            id: 'bold', name: 'Bold', blurb: 'Loud & confident', status: 'live',
            image: { src: '/templates/bold.webp', alt: '' }, demo: 'https://sites.leadconnectorhq.com/preview/oOc1n0WHZv6RbYvUGD3Z',
            best: 'Epic fantasy & genre fiction', text: 'High-contrast headlines and punchy excerpts for big-world storytellers.',
            colors: ['#161412', '#B4623F', '#F5EBDD'], colorsText: 'Charcoal, ember and bone.',
            touches: ['Dramatic dark serif', 'Excerpt spotlights', 'Saga & series pages'],
          },
          {
            id: 'literary', name: 'Literary', blurb: 'Elegant & bookish', status: 'hidden',
            image: { src: '/templates/literary.webp', alt: '' }, demo: 'https://authorsarc.com/literary',
            best: 'Literary and historical fiction, book-club reads', text: '',
            colors: ['#FAF7F0', '#1F3A4A', '#1A1A18'], colorsText: '',
            touches: [],
          },
          {
            id: 'minimal', name: 'Minimal', blurb: 'Simple & focused', status: 'hidden',
            image: { src: '/templates/minimal.webp', alt: '' }, demo: 'https://authorsarc.com/minimal',
            best: 'Debut authors who want one clean page for one book', text: '',
            colors: ['#FFFFFF', '#F2F2F2', '#111111'], colorsText: '',
            touches: [],
          },
        ], { item: 'template', max: 24 }),
      },
    },
  },
}
