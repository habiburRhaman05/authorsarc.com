/** Shown while someone looks at unpublished changes. A plain link: a prefetch would end the preview by itself. */
export default function PreviewBar() {
  return (
    <div role="status" className="fixed inset-x-3 bottom-3 z-[80] mx-auto flex max-w-xl flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-2xl bg-ink px-4 py-3 text-[14px] text-white shadow-2xl sm:px-5">
      <span><b className="font-semibold text-gold">Preview.</b> Visitors do not see these changes yet.</span>
      <a href="/preview/exit" className="rounded-full bg-white px-4 py-1.5 text-[13px] font-semibold text-ink hover:bg-paper">Leave preview</a>
    </div>
  )
}
