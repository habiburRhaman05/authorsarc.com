import { caption, eyebrow, picture, QUESTIONS, title } from './common'
import { choice, lines, long, rows, text } from './fields'

const KINDS = { text: 'Paragraph', big: 'Large line', shine: 'Large line, shining', quote: 'Aria says', list: 'Bubbles', path: 'Path' }
const PIECE = {
  kind: choice('Looks like', 'text', KINDS),
  title: long('Words', '', { required: true, rows: 4, hint: '*Stars* make words stand out, _underscores_ make a book title italic. Bubbles and paths: one per line.' }),
}

/** One chapter of the story: a picture beside a row of pieces. */
const chapter = (name, { eyebrow: line, heading, image, under, story }) => ({
  title: name, optional: true,
  fields: { eyebrow: eyebrow(line), heading: title(heading), image: picture(...image), caption: caption(under), story: rows('The story', PIECE, story, { item: 'piece', max: 30 }) },
})

export const OUR_STORY = {
  title: 'Our Story', path: '/our-story', layout: true,
  desc: 'Paul, Aria and why AuthorsARC exists.',
  sections: {
    hero: {
      title: 'Top of the page', single: true,
      fields: {
        eyebrow: eyebrow('Our story'),
        heading: title('You wrote the book.\nWe help with *what comes next.*'),
        text: long('Text', 'Meet the author who kept asking “why does this have to be this hard?”, and the guide who knows exactly what it feels like on the other side of Publish.', { rows: 3 }),
        button: text('First button', 'Read the story', { hint: 'Moves down to the timeline.' }),
        second: text('Second button', 'See How It Works'),
        pictures: rows('Pictures', { title: text('Name on the picture', ''), image: picture('', '', 'An upright picture works best here.') }, [
          ['Paul', { src: '/aria/paul.webp', alt: 'Paul, author and founder of AuthorsARC' }],
          ['Paul + Aria', { src: '/aria/arc.webp', alt: 'Paul and Aria together' }],
          ['Aria', { src: '/aria/aria-guide.webp', alt: 'Aria, the AuthorsARC guide' }],
        ], { item: 'picture', max: 3 }),
        numbers: rows('Numbers', { number: text('Number', '', { required: true }), title: text('Of what', '', { required: true }), text: text('Line below', '') }, [
          ['4', 'decades', 'in networking and technology'],
          ['3', 'books', 'written and published by Paul'],
          ['14', 'years', 'of rock-star ambition (it didn’t work out)'],
        ], { item: 'number', max: 3 }),
      },
    },
    ribbon: {
      title: 'Moving band', optional: true, single: true,
      fields: { lines: lines('Lines', ['You wrote the book', 'We help with what comes next', 'Start with strong roots', 'Grow from there', 'Make the next part easier'], { item: 'line', max: 10 }) },
    },
    timeline: {
      title: 'The story so far', optional: true, single: true,
      fields: {
        eyebrow: eyebrow('The story so far'),
        heading: title('From a guitar to *an author home.*'),
        milestones: rows('Milestones', { when: text('When', '', { required: true }), title: text('What', '', { required: true }), text: long('Text', '', { rows: 2 }) }, [
          ['Age 12', 'A guitar', 'Paul picks one up. The plan: become a rock star.'],
          ['Age 26', 'Amps for networks', 'He trades guitar amps for computer networks.'],
          ['Four decades', 'Technology', 'Network engineer, trainer, course developer and problem solver.'],
          ['The author years', 'Books of his own', 'He writes and publishes books, and helps other authors do the same.'],
          ['The problem', 'Publishing isn’t the finish line', 'The book was done. The author journey wasn’t. Enter Aria.'],
          ['Today', 'AuthorsARC', 'A professional author home to start with, and room to grow.'],
        ], { item: 'milestone', max: 6 }),
      },
    },
    paul: chapter('Chapter: Paul', {
      eyebrow: 'The author', heading: 'Meet *Paul.*', image: ['/aria/paul.webp', 'Paul, author and founder of AuthorsARC'],
      under: 'This is Paul. His original career plan was rock star. Fortunately for the music industry, that didn’t work out.',
      story: [
        ['text', 'Paul grew up in East Tennessee and picked up a guitar around age 12. For the next fourteen years or so, the plan was pretty straightforward: *become a rock star.* There was just one small problem. According to Paul, he eventually realized he wasn’t nearly as good at guitar as the plan required.'],
        ['text', 'So sometime around age 26, he traded guitar amps for computer networks. That turned into nearly four decades in networking and technology, including decades as a network engineer, technical trainer, course developer, and problem solver for a Fortune 100 technology company.'],
        ['text', 'Somewhere along the way, Paul developed a habit. He notices things that are harder than they should be. Then he asks:'],
        ['big', '*“Why does this have to be this hard?”*'],
        ['text', 'Eventually, Paul became an author too. He wrote and published books including _Living the Zero Life_, _Wanderlust Diaries_, and _Where-D The Money Go_, helped other authors bring their own books into the world, and built NextWave AI Agency.'],
        ['text', 'Then publishing handed him another problem. After the writing, editing, formatting, cover design and publishing, he discovered something every author eventually learns: *publishing the book does not finish the job.* Suddenly the author is expected to understand:'],
        ['list', 'websites\nAmazon\nreviews\nemail\nsocial media\nmarketing\nsales\nadvertising'],
        ['big', 'The book was finished. The author journey wasn’t.'],
        ['quote', 'Forty years of networking apparently prepared him for his true calling: arguing with book formatting and author websites.'],
      ],
    }),
    aria: chapter('Chapter: Aria', {
      eyebrow: 'The guide', heading: 'And then there was *Aria.*', image: ['/aria/aria-guide.webp', 'Aria, the fictional AuthorsARC guide'],
      under: 'Aria is AuthorsARC’s fictional guide. Her author problems, unfortunately, are very real.',
      story: [
        ['text', 'AuthorsARC needed a guide. Someone who understood writers. Someone who could make complicated things feel simple. Someone patient enough for publishing and sarcastic enough to survive it.'],
        ['text', 'Curly hair. Coral-red glasses. A pencil shoved through her bun. A love of books. Enough technology knowledge to be useful, and enough sarcasm to keep everyone honest.'],
        ['quote', 'I’m just the only woman in his life who lives in the Media Library.'],
        ['text', 'But Aria is more than a mascot. She represents the author AuthorsARC was built for. She wrote the book. She edited it until commas became personal enemies. She published it. She celebrated. Then she waited for readers to magically appear. *They did not.*'],
        ['text', 'Suddenly she was expected to become:'],
        ['list', 'a web designer\na marketer\nan email strategist\na social media manager\nan advertising expert\na salesperson\na part-time wizard'],
        ['big', '“I wrote a book!” became *“Wait... now what?”*'],
        ['text', 'Overwhelmed author → confident author with a foundation and a path forward. That is Aria’s ARC, and it is the same ARC AuthorsARC wants for every author who comes through the door.'],
        ['quote', 'Trust me. If I had known publishing came with this many side quests, I would’ve packed snacks.'],
      ],
    }),
    arc: chapter('Chapter: The ARC', {
      eyebrow: 'The ARC', heading: 'That’s where AuthorsARC *began.*', image: ['/aria/arc.webp', 'Paul and Aria, the technology and the story behind AuthorsARC'],
      under: 'Paul brought the technology. You bring the story. I mostly keep everyone from making this more complicated than it needs to be.',
      story: [
        ['text', 'Paul had spent decades taking complicated technology and making it easier for people to understand and use. Aria represented the author standing on the other side of Publish, wondering what in the world just happened. Somewhere between those two stories, AuthorsARC started to make sense.'],
        ['big', 'Authors should not have to learn an entirely new profession just to give their books a chance to be discovered.'],
        ['shine', 'Publishing makes your book available.\n*AuthorsARC helps make you discoverable.*'],
        ['text', 'The first step is simple: give the author a professional home online. Not another technology project. Not a blank website staring back at them waiting to be designed. A real author home where their books, story, readers, and future can begin to come together.'],
        ['path', 'Website\nReaders\nEmail\nMore Books\nPublishing Help\nMarketing Help\nWhatever Comes Next'],
        ['text', 'That is why we call the first package the *AuthorsARC Foundation*. The website is not supposed to be the whole journey. It is the foundation underneath it. Add what you need. Skip what you do not.'],
        ['big', 'Start with strong roots. Grow from there.'],
      ],
    }),
    faq: QUESTIONS,
    ending: {
      title: 'How the page ends', optional: true, single: true,
      fields: {
        eyebrow: eyebrow('And we’re just getting started'),
        text: long('Text', 'AuthorsARC will keep growing alongside the authors who use it. New tools. New services. More ways to help authors publish, connect with readers, market their work, and build whatever comes next in their own ARC. But the idea underneath all of it stays the same:'),
        heading: title('Make the next part *easier.*'),
        quote: long('Aria says', 'And if we can do that without making you learn six new software platforms, I’m calling it a win.', { rows: 2 }),
      },
    },
  },
}
