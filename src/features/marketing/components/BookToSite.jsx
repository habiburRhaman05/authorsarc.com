'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, MousePointer2, Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import s from './BookToSite.module.css'

/*
 * The three steps, played like a real visit: a cursor drags the cover in, clicks each field and types, picks one of four looks,
 * and on the finished website a reader signs up. It runs in a loop while it is on the screen; everything can be clicked.
 */

const BOOK = { cover: '/sneak-peek/ebook-cover.webp', title: 'Every Book Needs a Home', author: 'Paul Stryer', link: 'amazon.com/your-book', bio: 'An author’s workbook for building your website, growing your reader list and getting the word out.' }
const READER = 'reader@example.com'
const LOOKS = [['classic', 'Classic'], ['creative', 'Creative'], ['minimalist', 'Minimalist'], ['modern', 'Modern']]
/** Every round picks the next one: [looked at, looked at, picked]. */
const ROUNDS = [['minimalist', 'classic', 'creative'], ['classic', 'creative', 'modern'], ['creative', 'modern', 'classic']]

/** Runs once, when most of the element is on the screen. */
export function useSeen(threshold) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen]
}

const EMPTY = { title: '', author: '', link: '', bio: '', email: '', cover: 'away', focus: null, press: null, over: null, joined: false }
const FILLED = { ...EMPTY, title: BOOK.title, author: BOOK.author, link: BOOK.link, bio: BOOK.bio, cover: 'in' }
const FINISHED = { ...FILLED, step: 2, look: 'creative', email: READER, joined: true }

/** How long the ring of each step takes to fill; about as long as the step plays. */
export const STEP_TIME = ['11.8s', '5s', '4.6s']

/** Plays from one step to the end, again and again. alive() is false as soon as something else takes over. */
async function play({ stage, cursor, pointerInside, set, from, look, once, alive }) {
  const wait = (ms) => new Promise((resolve, reject) => { setTimeout(() => (alive() ? resolve() : reject(new Error('stopped'))), ms) })
  const jump = (x, y) => { cursor.style.transition = 'none'; cursor.style.transform = `translate(${x}px,${y}px)`; cursor.getBoundingClientRect() }
  const moveTo = async (name, ms = 520, [fx, fy] = [0.5, 0.55]) => {
    const box = stage.getBoundingClientRect(), at = stage.querySelector(`[data-at="${name}"]`).getBoundingClientRect()
    cursor.style.transition = `transform ${ms}ms cubic-bezier(.45,.05,.25,1), opacity .2s`
    cursor.style.transform = `translate(${at.left - box.left + at.width * fx}px,${at.top - box.top + at.height * fy}px)`
    await wait(ms + 60)
  }
  const click = async (name) => { set({ press: name }); await wait(170); set({ press: null }); await wait(90) }
  const type = async (key, text, pace) => {
    for (let i = 1; i <= text.length; i++) {
      set({ [key]: text.slice(0, i) })
      await wait(pace * (text[i - 1] === ' ' ? 1.7 : 0.65 + Math.random() * 0.7)) // nobody types like a machine
    }
  }

  const steps = [
    async () => {
      set({ ...EMPTY, step: 0, look: null })
      jump(stage.clientWidth * 0.55, stage.clientHeight * 1.05)
      await wait(500)
      set({ cover: 'in' })
      await moveTo('cover', 1000, [0.6, 0.62])
      await wait(250)
      for (const [key, pace] of [['title', 55], ['author', 65], ['link', 45], ['bio', 17]]) {
        await moveTo(key, 420, [0.3, 0.6])
        await click(key)
        set({ focus: key })
        await wait(140)
        await type(key, BOOK[key], pace)
        await wait(160)
      }
      set({ focus: null })
      await moveTo('next', 480)
      await click('next')
    },
    async (round) => {
      const [first, second, picked] = ROUNDS[round % ROUNDS.length]
      set({ ...FILLED, step: 1, look: null })
      await wait(750)
      for (const name of [first, second, picked]) {
        await moveTo(name, 620, [0.62, 0.45])
        set({ over: name })
        await wait(name === picked ? 350 : 480)
        while (pointerInside()) await wait(200) // the visitor is choosing
      }
      await click(picked)
      set({ look: picked, over: null })
      await wait(650)
      return picked
    },
    async (round, picked) => {
      set({ ...FILLED, step: 2, look: picked })
      await wait(1300)
      await moveTo('email', 700, [0.35, 0.6])
      await click('email')
      set({ focus: 'email' })
      await wait(150)
      await type('email', READER, 55)
      await moveTo('join', 380)
      await click('join')
      set({ focus: null, joined: true })
      await wait(once ? 400 : 5200)
    },
  ]
  let picked = look ?? 'creative'
  for (let round = 0, step = from; ; round++, step = 0) {
    for (; step < 3; step++) picked = (await steps[step](round, picked)) ?? picked
    if (once) return
  }
}

/** { ref, step, playing, goTo, stage }. stage: the props of <Stage>. */
export function useBookToSite() {
  const ref = useRef(null), stage = useRef(null), cursor = useRef(null), inside = useRef(false)
  const [scene, setScene] = useState({ ...EMPTY, step: 0, look: null })
  const [visible, setVisible] = useState(false)
  const [run, setRun] = useState({ from: 0 }) // { from, look, once }
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    // Someone who turned animations off sees the finished website, and can still press play.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setPaused(true); setScene(FINISHED) }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  const playing = visible && !paused
  useEffect(() => {
    if (!playing) return undefined
    let alive = true
    play({ ...run, stage: stage.current, cursor: cursor.current, pointerInside: () => inside.current, alive: () => alive, set: (change) => setScene((now) => ({ ...now, ...change })) })
      .then(() => setPaused(true), (error) => { if (alive) throw error })
    return () => { alive = false }
  }, [playing, run])
  const start = (next) => { setRun(next); setPaused(false) }
  return {
    ref, playing, step: scene.step,
    goTo: (from) => start({ from }),
    stage: {
      scene, playing, stage, cursor, inside,
      choose: (look) => { inside.current = false; start({ from: 2, look, once: true }) },
      toggle: () => (paused ? start({ from: scene.step === 2 ? 0 : scene.step }) : setPaused(true)),
    },
  }
}

/** The number of a step. Its ring fills while the step plays; a finished step gets a check. A thread joins it to the ones above and below. */
export function StepMark({ number, state, time, first, last }) {
  return (
    <span className={s.mark} data-state={state} data-first={first || undefined} data-last={last || undefined} style={{ '--time': time }}>
      <span className={s.disc}>
        <svg aria-hidden="true" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22.5" /><circle cx="24" cy="24" r="22.5" pathLength="1" /></svg>
        {state === 'done' ? <><Check aria-hidden="true" className={s.check} strokeWidth={3} /><span className="sr-only">{number}</span></> : number}
      </span>
    </span>
  )
}

const Caret = () => <i className={s.caret} />

/** The author's page in one look. The same drawing is the small picture to choose and the finished website (live). */
function Page({ look, live }) {
  return (
    <span className={s.page} data-look={look}>
      <span className={s.words}>
        <span className={s.author}>{BOOK.author}</span>
        <span className={s.title}>{BOOK.title}</span>
        <span className={s.bio}>{BOOK.bio}</span>
        <span className={s.buy}>Buy on Amazon</span>
      </span>
      <span className={s.panel}><img src={BOOK.cover} alt="" /></span>
      <span className={s.signup}>
        Get book updates
        <span className={s.field} data-at={live && 'email'} data-focus={live?.focus === 'email' || undefined}>{live?.email}{live?.focus === 'email' && <Caret />}{!live?.email && live?.focus !== 'email' && <em>Your email</em>}</span>
        <span className={s.join} data-at={live && 'join'} data-press={live?.press === 'join' || undefined}>{live?.joined ? <Check strokeWidth={3.5} /> : 'Join'}</span>
      </span>
    </span>
  )
}

function Input({ name, label, scene, className }) {
  const on = scene.focus === name
  return (
    <div className={cn(s.input, className)}>
      <small>{label}</small>
      <p data-at={name} data-focus={on || undefined}><span className={s.room}>{BOOK[name]}</span><span className={s.typed}>{scene[name]}{on && <Caret />}</span></p>
    </div>
  )
}

export function Stage({ scene, playing, stage, cursor, inside, choose, toggle }) {
  const { step, look, over, press } = scene
  const pointer = (is) => (e) => { if (e.pointerType === 'mouse') inside.current = is }
  return (
    <div ref={stage} className={s.stage} data-step={step} data-look={look ?? 'none'} data-playing={playing || undefined}>
      <p className="sr-only">You fill in a short form about your book, choose one of our looks, and get your author website, where readers can sign up.</p>

      <div aria-hidden="true" className={s.form}>
        <strong>About your book</strong>
        <div className={s.fields}>
          <div className={s.drop} data-at="cover" data-cover={scene.cover}><small>Drop your<br />cover here</small><img src={BOOK.cover} alt="" /></div>
          <div className={s.inputs}>
            <Input name="title" label="Book title" scene={scene} />
            <Input name="author" label="Author name" scene={scene} />
            <Input name="link" label="Amazon link" scene={scene} />
          </div>
        </div>
        <Input name="bio" label="About the book" scene={scene} className={s.long} />
        <span className={s.next} data-at="next" data-press={press === 'next' || undefined}>Continue</span>
      </div>

      <div role="group" aria-label="Choose a look" className={s.looks} onPointerEnter={pointer(true)} onPointerLeave={pointer(false)}>
        {LOOKS.map(([id, name]) => (
          <button key={id} type="button" data-at={id} data-over={over === id || undefined} data-press={press === id || undefined} data-picked={look === id || undefined} aria-label={`Show the ${name} look`} onClick={() => choose(id)}>
            <span aria-hidden="true" className={s.thumb}><Page look={id} /></span>
            <span aria-hidden="true" className={s.name}>{name}</span>
            <i aria-hidden="true" className={s.tick}><Check strokeWidth={3.5} /></i>
          </button>
        ))}
      </div>

      <div aria-hidden="true" className={s.window}>
        <div className={s.bar}><i /><i /><i /><span>your-name.com</span></div>
        <Page look={look ?? 'creative'} live={scene} />
      </div>
      <div aria-hidden="true" className={s.reader} data-on={(step === 2 && scene.joined) || undefined}><i />A new reader on your list</div>
      <span ref={cursor} aria-hidden="true" className={s.cursor} data-press={Boolean(press) || undefined}><MousePointer2 /></span>
      <button type="button" className={s.toggle} onClick={toggle} aria-label={playing ? 'Pause the animation' : 'Play the animation'}><span>{playing ? <Pause /> : <Play />}</span></button>
    </div>
  )
}
