export interface QuickLink {
  id: string
  label: string
  /** Illustration shown on the card */
  image: string
  onClick?: () => void
}

/** Illustrated shortcuts at the top of Home: two by two on phones, one row from sm; every card matches the tallest */
export function QuickLinks({ links }: { links: QuickLink[] }) {
  return (
    <nav aria-labelledby="quick-actions-heading">
      <h2 id="quick-actions-heading" className="mb-4 text-2xl font-semibold tracking-tight text-slate-900">
        Quick actions
      </h2>
      <ul className="grid auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-4">
        {links.map((link) => (
          <li key={link.id} className="@container flex min-w-0">
            <button
              type="button"
              onClick={link.onClick}
              className="group flex h-full w-full flex-col items-start gap-2.5 rounded-2xl border border-slate-200 bg-white p-3 @[10rem]:flex-row @[10rem]:items-center @[13rem]:gap-3 text-left transition hover:-translate-y-0.5 hover:border-slate-300"
            >
              <img src={link.image} alt="" className="h-11 w-11 shrink-0 rounded-xl object-cover @[13rem]:h-14 @[13rem]:w-14" />
              <span lang="en" className="min-w-0 text-sm leading-snug font-medium hyphens-auto text-slate-900 @[13rem]:text-base">{link.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
