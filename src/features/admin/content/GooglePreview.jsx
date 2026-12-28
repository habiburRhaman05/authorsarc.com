const cut = (text, max) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text)

/** Roughly how Google lists the page. */
export default function GooglePreview({ values, home, path }) {
  const title = path === '/' ? values.title : `${values.title} · AuthorsARC`
  return (
    <figure className="rounded-xl border border-[#E3D8C6] bg-white p-4">
      <figcaption className="mb-2 text-xs text-muted-foreground">In Google, roughly</figcaption>
      <p className="truncate text-[13px] text-[#4d5156]">authorsarc.com{path === '/' ? '' : ` › ${path.slice(1)}`}</p>
      <p className="text-[18px] leading-snug text-[#1a0dab] sm:text-[20px]">{cut(title, 62)}</p>
      <p className="mt-0.5 text-[14px] leading-snug text-[#4d5156]">{cut(values.description || home.description, 160)}</p>
    </figure>
  )
}
