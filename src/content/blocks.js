import { choice, heading, image, lines, link, long, rows, text } from './fields'
import { videoOf } from './reviews'

/*
 * Ready-made sections that can be added to any page. What they look like is in features/marketing/components/Blocks.jsx,
 * under the same names. The words here are examples to start from.
 */

export const TONES = { paper: 'Cream', sand: 'Sand', white: 'White' }
const eyebrow = () => text('Small line above the headline', '')
const title = (value) => heading('Headline', value)
const tone = (value = 'paper') => choice('Background', value, TONES)
const buttons = (value = '') => ({
  button: text('Button', value, { hint: 'Left empty, no button is shown.' }),
  link: link('Button opens', '/get-started'),
})
const HINT = 'Leave an empty line between paragraphs.'

export const BLOCKS = {
  top: {
    title: 'Page opening', about: 'The large headline at the start of a page',
    fields: { eyebrow: eyebrow(), heading: title('A headline for *this page*'), text: long('Text', '', { rows: 3 }), ...buttons(), image: image('Picture', { src: '', alt: '' }, { hint: 'Without a picture the words are centred.' }), caption: text('Line under the picture', '') },
  },
  text: {
    title: 'Text', about: 'A headline and paragraphs',
    fields: { tone: tone(), eyebrow: eyebrow(), heading: title(''), text: long('Text', '', { rows: 12, hint: HINT }), align: choice('Alignment', 'left', { left: 'Left', center: 'Centred' }), ...buttons() },
  },
  picture: {
    title: 'Text with picture', about: 'Words on one side, a picture on the other',
    fields: {
      tone: tone(), eyebrow: eyebrow(), heading: title('Say it with a *picture*'), text: long('Text', '', { rows: 6, hint: HINT }), ticks: lines('Short points with a tick', [], { item: 'point', max: 8 }), ...buttons(),
      image: image('Picture', { src: '', alt: '' }), caption: text('Line under the picture', ''), side: choice('Picture', 'right', { left: 'On the left', right: 'On the right' }),
    },
  },
  cards: {
    title: 'Cards', about: 'Two to twelve short points side by side',
    fields: {
      tone: tone('sand'), eyebrow: eyebrow(), heading: title('What you *get*'), text: long('Text', '', { rows: 2 }),
      items: rows('Cards', { title: text('Headline', '', { required: true }), text: long('Text', '', { rows: 2 }), image: image('Picture', { src: '', alt: '' }), link: link('Opens', '') }, [['First point', 'A sentence about it.'], ['Second point', 'A sentence about it.'], ['Third point', 'A sentence about it.']], { item: 'card', max: 12 }),
    },
  },
  steps: {
    title: 'Steps', about: 'What happens first, next and last',
    fields: {
      tone: tone(), eyebrow: eyebrow(), heading: title('How it *goes*'), text: long('Text', '', { rows: 2 }),
      items: rows('Steps', { title: text('Step', '', { required: true }), text: long('Text', '', { rows: 2 }) }, [['First', 'What happens at the start.'], ['Then', 'What happens next.'], ['Finally', 'How it ends.']], { item: 'step', max: 10 }), ...buttons(),
    },
  },
  questions: {
    title: 'Questions and answers', about: 'Questions only for this page, opened with a click',
    fields: { tone: tone(), eyebrow: eyebrow(), heading: title('Good to *know*'), text: long('Text', '', { rows: 2 }), items: rows('Questions', { title: text('Question', '', { required: true }), text: long('Answer', '', { required: true }) }, [], { item: 'question', max: 40 }) },
  },
  reviews: {
    title: 'Reviews', about: 'The written reviews you published',
    note: 'Shows the reviews marked for the Reviews page under “Reviews & videos”.',
    fields: { tone: tone('sand'), eyebrow: eyebrow(), heading: title('Kind words from *authors*'), text: long('Text', '', { rows: 2 }) },
  },
  video: {
    title: 'Video', about: 'One large video from YouTube, Vimeo or your media',
    fields: {
      tone: tone('sand'), eyebrow: eyebrow(), heading: title('See it *yourself*'), text: long('Text', '', { rows: 2 }),
      url: text('Video address', '', { required: true, video: true, hint: 'Paste a YouTube or Vimeo link, or choose a video from your media.', problem: (v) => (v && !videoOf(v) ? 'Please use a YouTube or Vimeo link, or choose a video from your media.' : '') }),
      cover: image('Cover picture', { src: '', alt: '' }, { hint: 'Shown before the video plays. A YouTube video brings its own.' }),
    },
  },
  pricing: {
    title: 'Pricing', about: 'Your plan cards with their prices',
    note: 'The cards themselves are under “Plans & pricing”.',
    fields: { tone: tone(), eyebrow: eyebrow(), heading: title('Choose your *plan*'), text: long('Text', '', { rows: 2 }) },
  },
  templates: {
    title: 'Website designs', about: 'Your templates to look through',
    note: 'The templates themselves are under “Templates”.',
    fields: { tone: tone('sand'), eyebrow: eyebrow(), heading: title('Choose a look that feels like *you*'), text: long('Text', '', { rows: 2 }) },
  },
  banner: {
    title: 'Button banner', about: 'A dark band with one clear invitation',
    fields: { heading: title('Ready when *you* are.'), text: long('Text', '', { rows: 2 }), ...buttons('Build My Author Site') },
  },
}
