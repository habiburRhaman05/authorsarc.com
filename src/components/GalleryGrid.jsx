import { D, galleryDesc, galleryIdx, galleryImg } from '../data'

export default function GalleryGrid() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {galleryIdx.map((n, k) => (
        <div key={n} className="card spot p-4 flex flex-col gap-3 reveal" style={{ '--d': `${k * 0.1}s` }}>
          <div className="aspect-[16/10] rounded-xl overflow-hidden border border-sand group"><img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={`${D[n].style} template`} src={galleryImg[k]} /></div>
          <div>
            <span className="font-mono text-[10px] uppercase text-forest font-semibold">Style 0{n + 1}</span>
            <h4 className="font-serif text-xl">{D[n].style}</h4>
            <p className="text-xs text-stone-600 mt-1">{galleryDesc[k]}</p>
          </div>
          <div className="mt-auto pt-3 border-t border-sand flex justify-between items-center">
            <a target="_blank" rel="noopener" href={D[n].demo} className="text-xs font-semibold text-rustdeep hover:underline">Preview ↗</a>
            <a href="/get-started" className="px-3.5 py-1.5 rounded-full bg-paper hover:bg-ink hover:text-white transition text-xs font-semibold">Choose</a>
          </div>
        </div>
      ))}
    </div>
  )
}
