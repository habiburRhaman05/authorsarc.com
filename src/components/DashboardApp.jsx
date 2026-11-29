import { useEffect, useState } from 'react'
import { D, dashTabs, fans, dashBooks, dashPosts, dashCampaigns, dashToggles } from '../data'

function CountUp({ to }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let raf
    const t0 = performance.now()
    const tick = (t) => {
      const p = Math.min((t - t0) / 1400, 1)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to])
  return <>{n.toLocaleString()}</>
}

function Bar({ w, grad }) {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setWidth(Math.min(w, 100))))
    return () => cancelAnimationFrame(id)
  }, [w])
  return <div className={`h-full rounded-full bg-gradient-to-r ${grad}`} style={{ width: `${width}%`, transition: 'width 1s cubic-bezier(.16,1,.3,1)' }} />
}

const Kpi = ({ icon, label, val, delta, suf = '' }) => (
  <div className="rounded-2xl border border-sand p-4">
    <div className="flex items-center justify-between text-stone-500"><span className="text-xs font-medium">{label}</span><span className="material-symbols-outlined text-rust text-[20px]">{icon}</span></div>
    <div className="font-serif text-3xl mt-2 tabular-nums"><CountUp to={val} />{suf}</div>
    <p className="text-xs text-emerald-600 font-semibold mt-1">▲ {delta} vs last month</p>
  </div>
)

const segTag = { VIP: 'bg-amber-50 text-amber-700', 'ARC team': 'bg-violet-50 text-violet-700', Reader: 'bg-blue-50 text-blue-700' }

function Overview() {
  return (
    <>
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        <Kpi icon="groups" label="Fans on list" val={3482} delta="12%" />
        <Kpi icon="visibility" label="Site visits" val={18240} delta="24%" />
        <Kpi icon="shopping_cart" label="Buy clicks" val={1126} delta="9%" />
        <Kpi icon="mail" label="Avg. open rate" val={58} delta="4%" suf="%" />
      </div>
      <div className="grid lg:grid-cols-3 gap-4 mt-4">
        <div className="lg:col-span-2 rounded-2xl border border-sand p-5">
          <div className="flex items-center justify-between"><h4 className="font-semibold text-sm">Visitors · last 30 days</h4><span className="text-[11px] bg-paper rounded-full px-2.5 py-1 text-stone-500">Daily</span></div>
          <svg viewBox="0 0 400 140" className="w-full h-40 mt-3">
            <defs><linearGradient id="dg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#D25045" stopOpacity=".35" /><stop offset="1" stopColor="#D25045" stopOpacity="0" /></linearGradient></defs>
            <path d="M0 110 L30 98 L60 104 L90 82 L120 90 L150 66 L180 74 L210 52 L240 60 L270 40 L300 48 L330 28 L360 34 L400 14 L400 140 L0 140Z" fill="url(#dg)" />
            <path className="dash-line" d="M0 110 L30 98 L60 104 L90 82 L120 90 L150 66 L180 74 L210 52 L240 60 L270 40 L300 48 L330 28 L360 34 L400 14" fill="none" stroke="#D25045" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
          </svg>
        </div>
        <div className="rounded-2xl border border-sand p-5">
          <h4 className="font-semibold text-sm">Recent activity</h4>
          <ul className="mt-3 space-y-3 text-xs text-stone-600">
            <li className="flex gap-2.5"><span className="material-symbols-outlined text-rust text-[18px]">person_add</span><span><b className="text-ink">Olivia B.</b> joined your reader list<br /><span className="text-stone-400">2 min ago</span></span></li>
            <li className="flex gap-2.5"><span className="material-symbols-outlined text-rust text-[18px]">shopping_cart</span><span>Amazon click on <b className="text-ink">Carry On</b><br /><span className="text-stone-400">14 min ago</span></span></li>
            <li className="flex gap-2.5"><span className="material-symbols-outlined text-rust text-[18px]">forum</span><span><b className="text-ink">Ava M.</b> posted in Community<br /><span className="text-stone-400">1 hr ago</span></span></li>
            <li className="flex gap-2.5"><span className="material-symbols-outlined text-rust text-[18px]">mail</span><span>Campaign delivered to 3,482 fans<br /><span className="text-stone-400">Yesterday</span></span></li>
          </ul>
        </div>
      </div>
    </>
  )
}

function Fans() {
  const [q, setQ] = useState('')
  const rows = fans.filter((f) => (f[0] + f[1]).toLowerCase().includes(q.toLowerCase()))
  const exportCsv = () => {
    const csv = 'Name,Email,Source,Joined,Segment\n' + fans.map((f) => f.map((x) => '"' + x + '"').join(',')).join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    a.download = 'fan-list.csv'
    a.click()
  }
  return (
    <>
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <label className="flex items-center gap-2 flex-1 min-w-[200px] rounded-full border border-sand bg-paper px-4 py-2.5 text-sm"><span className="material-symbols-outlined text-stone-400 text-[18px]">search</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search fans by name or email" className="w-full bg-transparent border-0 p-0 text-sm focus:ring-0" /></label>
        <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 rounded-full px-3 py-2">+124 this month</span>
        <button onClick={exportCsv} className="btn-gold rounded-full px-4 py-2.5 text-xs font-semibold flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px]">download</span>Export CSV</button>
      </div>
      <div className="rounded-2xl border border-sand overflow-x-auto">
        <table className="w-full text-sm min-w-[560px]">
          <thead className="bg-paper text-[11px] uppercase tracking-wider text-stone-500"><tr><th className="text-left px-4 py-3">Fan</th><th className="text-left px-4 py-3">Source</th><th className="text-left px-4 py-3">Joined</th><th className="text-left px-4 py-3">Segment</th></tr></thead>
          <tbody>
            {rows.length ? rows.map((f) => (
              <tr key={f[1]} className="border-t border-sand hover:bg-paper transition">
                <td className="px-4 py-3"><b>{f[0]}</b><div className="text-xs text-stone-500">{f[1]}</div></td>
                <td className="px-4 py-3 text-stone-600">{f[2]}</td>
                <td className="px-4 py-3 text-stone-600">{f[3]}</td>
                <td className="px-4 py-3"><span className={`text-[11px] font-semibold rounded-full px-2.5 py-1 ${segTag[f[4]]}`}>{f[4]}</span></td>
              </tr>
            )) : <tr><td colSpan="4" className="px-4 py-8 text-center text-stone-400">No fans found</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  )
}

function Books() {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {dashBooks.map((b) => (
        <div key={b[0]} className="rounded-2xl border border-sand p-4 flex gap-4 hover:shadow-lg hover:-translate-y-0.5 transition">
          <img src={D[b[4]].img} className="w-20 aspect-[2/3] object-cover rounded-md shadow-md" alt={b[0]} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2"><h4 className="font-serif text-lg truncate">{b[0]}</h4><span className={`text-[10px] font-semibold uppercase rounded-full px-2 py-0.5 ${b[2] === 'Published' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{b[2]}</span></div>
            <p className="text-xs text-stone-500 mt-1">{b[1]}</p>
            <p className="text-xs text-stone-500 mt-2 flex items-center gap-1"><span className="material-symbols-outlined text-[15px] text-rust">link</span>{b[3]} retailer links</p>
            <div className="flex gap-2 mt-3"><button className="text-xs font-semibold border border-sand rounded-full px-3 py-1.5 hover:bg-paper">Edit</button><button className="text-xs font-semibold border border-sand rounded-full px-3 py-1.5 hover:bg-paper">Links</button></div>
          </div>
        </div>
      ))}
      <button className="rounded-2xl border-2 border-dashed border-sand text-stone-500 hover:text-rust hover:border-rust transition min-h-[150px] flex flex-col items-center justify-center gap-2 text-sm font-semibold"><span className="material-symbols-outlined text-3xl">add_circle</span>Add a new book</button>
    </div>
  )
}

function Community() {
  const [liked, setLiked] = useState({})
  return (
    <div className="grid lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 space-y-3">
        <div className="rounded-2xl border border-sand p-3 flex items-center gap-3"><span className="w-9 h-9 rounded-full bg-gradient-to-br from-rust to-gold text-white text-xs font-semibold grid place-items-center">ST</span><input placeholder="Share an update with your readers…" className="flex-1 bg-transparent border-0 text-sm focus:ring-0" /><button className="btn-gold rounded-full px-4 py-2 text-xs font-semibold">Post</button></div>
        {dashPosts.map((p, i) => (
          <div key={p[0]} className="rounded-2xl border border-sand p-4">
            <div className="flex items-center gap-3"><span className="w-9 h-9 rounded-full bg-paper border border-sand text-xs font-semibold grid place-items-center text-rustdeep">{p[1]}</span><div><b className="text-sm">{p[0]}</b><p className="text-[11px] text-stone-400">{p[4]}</p></div></div>
            <p className="text-sm text-stone-700 mt-3">{p[2]}</p>
            <div className="flex gap-4 mt-3 text-xs text-stone-500">
              <button onClick={() => setLiked((l) => ({ ...l, [i]: !l[i] }))} className={`flex items-center gap-1 hover:text-rust ${liked[i] ? 'text-rust font-semibold' : ''}`}><span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: `'FILL' ${liked[i] ? 1 : 0}` }}>favorite</span><span>{p[3] + (liked[i] ? 1 : 0)}</span></button>
              <button className="flex items-center gap-1 hover:text-rust"><span className="material-symbols-outlined text-[16px]">chat_bubble</span>Reply</button>
            </div>
          </div>
        ))}
      </div>
      <div className="space-y-3">
        <div className="rounded-2xl border border-sand p-4"><h4 className="font-semibold text-sm">Community health</h4><div className="grid grid-cols-2 gap-3 mt-3 text-center"><div className="rounded-xl bg-paper py-3"><div className="font-serif text-2xl">1,204</div><p className="text-[11px] text-stone-500">Members</p></div><div className="rounded-xl bg-paper py-3"><div className="font-serif text-2xl">86%</div><p className="text-[11px] text-stone-500">Active</p></div></div></div>
        <div className="rounded-2xl border border-sand p-4"><h4 className="font-semibold text-sm">Upcoming event</h4><div className="mt-3 flex gap-3"><div className="rounded-xl bg-forest text-white text-center px-3 py-2"><div className="text-[10px] uppercase">Apr</div><div className="font-serif text-xl leading-none">18</div></div><div className="text-sm"><b>Live Q&amp;A with Sarah</b><p className="text-xs text-stone-500 mt-0.5">148 readers going</p></div></div></div>
      </div>
    </div>
  )
}

function Campaigns() {
  return (
    <div className="space-y-3">
      {dashCampaigns.map((c) => (
        <div key={c[0]} className="rounded-2xl border border-sand p-4">
          <div className="flex flex-wrap items-center justify-between gap-2"><div><b className="text-sm">{c[0]}</b><p className="text-xs text-stone-500 mt-0.5">{c[1]}</p></div><button className="text-xs font-semibold border border-sand rounded-full px-3 py-1.5 hover:bg-paper">Duplicate</button></div>
          <div className="grid sm:grid-cols-2 gap-4 mt-3 text-xs">
            <div><div className="flex justify-between text-stone-500 mb-1"><span>Open rate</span><b className="text-ink">{c[2]}%</b></div><div className="h-2 rounded-full bg-sand overflow-hidden"><Bar w={c[2]} grad="from-rust to-gold" /></div></div>
            <div><div className="flex justify-between text-stone-500 mb-1"><span>Click rate</span><b className="text-ink">{c[3]}%</b></div><div className="h-2 rounded-full bg-sand overflow-hidden"><Bar w={c[3] * 2.5} grad="from-forest to-rust" /></div></div>
          </div>
        </div>
      ))}
      <button className="btn-gold rounded-full px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px]">edit</span>New campaign</button>
    </div>
  )
}

function Settings({ siteDetails, onSiteDetailsChange }) {
  const [on, setOn] = useState(dashToggles.map((t) => t[2]))
  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <div className="lg:col-span-2 rounded-2xl border border-sand p-5">
        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center gap-2"><span className="material-symbols-outlined text-rust">edit_note</span><h4 className="font-semibold text-sm">Website content &amp; SEO</h4></div>
            <div className="mt-4 space-y-3">
              <label className="block text-xs font-medium text-stone-600">Website name
                <input value={siteDetails.websiteName} onChange={(e) => onSiteDetailsChange('websiteName', e.target.value)} maxLength={60} className="mt-1.5 w-full rounded-xl border border-sand px-3 py-2.5 text-sm font-normal text-ink focus:border-rust focus:ring-rust" />
              </label>
              <label className="block text-xs font-medium text-stone-600">Homepage hero heading
                <textarea value={siteDetails.heroHeading} onChange={(e) => onSiteDetailsChange('heroHeading', e.target.value)} maxLength={120} rows={2} className="mt-1.5 w-full resize-y rounded-xl border border-sand px-3 py-2.5 text-sm font-normal text-ink focus:border-rust focus:ring-rust" />
              </label>
              <label className="block text-xs font-medium text-stone-600">Meta title <span className="float-right text-stone-400">{siteDetails.metaTitle.length}/60</span>
                <input value={siteDetails.metaTitle} onChange={(e) => onSiteDetailsChange('metaTitle', e.target.value)} maxLength={60} className="mt-1.5 w-full rounded-xl border border-sand px-3 py-2.5 text-sm font-normal text-ink focus:border-rust focus:ring-rust" />
              </label>
              <label className="block text-xs font-medium text-stone-600">Meta description <span className="float-right text-stone-400">{siteDetails.metaDescription.length}/160</span>
                <textarea value={siteDetails.metaDescription} onChange={(e) => onSiteDetailsChange('metaDescription', e.target.value)} maxLength={160} rows={3} className="mt-1.5 w-full resize-y rounded-xl border border-sand px-3 py-2.5 text-sm font-normal text-ink focus:border-rust focus:ring-rust" />
              </label>
            </div>
            <p className="text-[11px] text-stone-400 mt-3">Preview updates as you type. Publishing is not connected in this demo.</p>
          </div>
          <div className="space-y-3">
            <div className="rounded-2xl bg-gradient-to-br from-forest to-ink p-5 text-white">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[.16em] text-white/60"><span>Homepage preview</span><span className="flex items-center gap-1.5"><i className="w-1.5 h-1.5 rounded-full bg-emerald-400" />Preview</span></div>
              <p className="font-serif text-lg mt-5">{siteDetails.websiteName || 'Your website name'}</p>
              <h5 className="font-serif text-2xl leading-tight mt-2">{siteDetails.heroHeading || 'Your homepage headline'}</h5>
              <p className="text-xs text-white/60 mt-4">Author website · Home</p>
            </div>
            <div className="rounded-2xl border border-sand bg-paper p-4">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-stone-400">Search result preview</div>
              <p className="text-[11px] text-stone-500 mt-2">sarahthorne.com</p>
              <p className="text-sm text-blue-700 mt-0.5">{siteDetails.metaTitle || 'Add a meta title'}</p>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">{siteDetails.metaDescription || 'Add a meta description for search engines.'}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="rounded-2xl border border-sand p-5"><h4 className="font-semibold text-sm">Custom domain</h4><div className="mt-3 flex items-center gap-2 rounded-full border border-sand bg-paper px-4 py-2.5 text-sm"><span className="material-symbols-outlined text-emerald-600 text-[18px]">verified</span>sarahthorne.com<span className="ml-auto text-[11px] font-semibold text-emerald-700">SSL active</span></div></div>
      {dashToggles.map((t, i) => (
        <div key={t[0]} className="rounded-2xl border border-sand p-5 flex items-center justify-between gap-4">
          <div><b className="text-sm">{t[0]}</b><p className="text-xs text-stone-500 mt-0.5">{t[1]}</p></div>
          <button onClick={() => setOn((o) => o.map((v, k) => (k === i ? !v : v)))} className={`relative w-11 h-6 rounded-full transition shrink-0 ${on[i] ? 'bg-rust' : 'bg-stone-300'}`}>
            <span className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all" style={{ left: on[i] ? 22 : 2 }} />
          </button>
        </div>
      ))}
    </div>
  )
}

const views = { overview: Overview, fans: Fans, books: Books, community: Community, campaigns: Campaigns, settings: Settings }

export default function DashboardApp() {
  const [cur, setCur] = useState('overview')
  const [fade, setFade] = useState(false)
  const [siteDetails, setSiteDetails] = useState({
    websiteName: 'Sarah Thorne',
    heroHeading: 'Stories worth sharing. Words worth remembering.',
    metaTitle: 'Sarah Thorne | Historical Fiction Author',
    metaDescription: 'Discover historical novels, explore Sarah Thorne’s latest books, and join her reader community.',
  })
  const show = (id) => {
    if (id === cur) return
    setFade(true)
    setTimeout(() => { setCur(id); setFade(false) }, 180)
  }
  const updateSiteDetails = (field, value) => setSiteDetails((current) => ({ ...current, [field]: value }))
  const t = dashTabs.find((x) => x[0] === cur)
  const View = views[cur]
  return (
    <div className="reveal mt-14 rounded-[1.75rem] bg-white text-ink overflow-hidden border border-white/30 shadow-[0_60px_120px_-30px_rgba(0,0,0,.8)] ring-8 ring-white/5">
      <div className="h-11 bg-[#F1ECE2] px-5 flex items-center justify-between border-b border-sand">
        <div className="flex gap-2"><i className="w-3 h-3 rounded-full bg-[#ff5f56]" /><i className="w-3 h-3 rounded-full bg-[#ffbd2e]" /><i className="w-3 h-3 rounded-full bg-[#27c93f]" /></div>
        <div className="bg-white border border-sand rounded-full px-4 py-1 text-xs text-stone-500 font-mono flex items-center gap-1.5"><span className="material-symbols-outlined text-[13px] text-forest">lock</span>app.authorsarc.com/dashboard</div>
        <span className="w-7 h-7 rounded-full bg-gradient-to-br from-rust to-gold text-white text-[11px] font-semibold grid place-items-center">ST</span>
      </div>
      <div className="grid md:grid-cols-[220px_1fr]">
        <aside className="bg-[#F7F5F0] border-b md:border-b-0 md:border-r border-sand p-3 md:p-4">
          <div className="hidden md:flex items-center px-2 pb-4 mb-3 border-b border-sand"><img src="https://assets.cdn.filesafe.space/LtcjOt33PCXFEbu8fs7a/media/6ac84b63195f9172ed0210d0.png" alt="AuthorsARC" className="h-7 w-auto" /></div>
          <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible text-sm font-medium">
            {dashTabs.map((d) => (
              <button key={d[0]} onClick={() => show(d[0])} className={'shrink-0 flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left transition whitespace-nowrap ' + (d[0] === cur ? 'bg-white shadow-sm border border-sand text-rustdeep' : 'text-stone-600 hover:bg-white/70')}>
                <span className="material-symbols-outlined text-[20px]">{d[1]}</span>{d[2]}
              </button>
            ))}
          </nav>
          <div className="hidden md:block mt-6 rounded-2xl bg-gradient-to-br from-forest to-ink text-white p-4">
            <p className="text-xs text-white/70">Site status</p>
            <p className="font-semibold text-sm flex items-center gap-2 mt-1"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />Live · 99.9% uptime</p>
            <a href="/get-started" className="mt-3 block text-center rounded-full bg-white/15 hover:bg-white/25 transition text-xs font-semibold py-2">View my site ↗</a>
          </div>
        </aside>
        <div className="p-5 md:p-8 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div><h3 className="font-serif text-2xl md:text-3xl">{t[3]}</h3><p className="text-sm text-stone-500 mt-0.5">{t[4]}</p></div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold bg-emerald-50 text-emerald-700 rounded-full px-3 py-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />Preview · {siteDetails.websiteName || 'Author site'}</span>
          </div>
          <div className="min-h-[460px] transition-all duration-300" style={{ opacity: fade ? 0 : 1, transform: fade ? 'translateY(8px)' : 'none' }}>
            <View key={cur} siteDetails={siteDetails} onSiteDetailsChange={updateSiteDetails} />
          </div>
        </div>
      </div>
    </div>
  )
}
