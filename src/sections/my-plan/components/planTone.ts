// Same treatment as Home's cover card: road photo under a plan-coloured overlay (Max green, Plus orange, Roadcare blue)
const planTones = {
  max: {
    overlay: 'from-emerald-900/95 via-emerald-800/85 to-emerald-700/40',
    label: 'text-emerald-200',
    dot: 'bg-emerald-300',
    bar: 'bg-emerald-300',
    button: 'text-emerald-800 hover:bg-emerald-50',
  },
  plus: {
    overlay: 'from-orange-800/95 via-orange-700/85 to-orange-600/40',
    label: 'text-orange-100',
    dot: 'bg-orange-200',
    bar: 'bg-orange-200',
    button: 'text-orange-800 hover:bg-orange-50',
  },
  base: {
    overlay: 'from-sky-900/95 via-sky-800/85 to-sky-700/40',
    label: 'text-sky-200',
    dot: 'bg-sky-300',
    bar: 'bg-sky-300',
    button: 'text-sky-800 hover:bg-sky-50',
  },
}

export function toneFor(planName: string) {
  const name = planName.toLowerCase()
  return name.includes('max') ? planTones.max : name.includes('plus') ? planTones.plus : planTones.base
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "14 Sep 2027" from an ISO date */
export function formatDate(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}
