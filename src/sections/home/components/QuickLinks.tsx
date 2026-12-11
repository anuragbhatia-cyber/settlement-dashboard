export interface QuickLink {
  id: string
  label: string
  /** Illustration shown on the card */
  image: string
  onClick?: () => void
}

/** Illustrated shortcuts at the top of Home: two by two on phones, one row from sm */
export function QuickLinks({ links }: { links: QuickLink[] }) {
  return (
    <nav aria-labelledby="quick-actions-heading">
      <h2 id="quick-actions-heading" className="mb-4 text-2xl font-semibold tracking-tight text-slate-900">
        Quick actions
      </h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {links.map((link) => (
          <li key={link.id} className="min-w-0">
            <button
              type="button"
              onClick={link.onClick}
              className="group flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-left transition hover:-translate-y-0.5 hover:border-slate-300"
            >
              <img src={link.image} alt="" className="h-14 w-14 shrink-0 rounded-xl object-cover" />
              <span className="min-w-0 text-base leading-snug font-medium text-slate-900">{link.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
