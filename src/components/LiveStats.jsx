import { useEffect, useState } from 'react'
import { Download, Eye } from 'lucide-react'
import { DOWNLOAD_EVENT, getDownloadCount, getVisitCount } from '../lib/counters'

const format = (value) => (value === null ? '—' : new Intl.NumberFormat('en-IN').format(value))

export default function LiveStats() {
  const [stats, setStats] = useState({ visits: null, downloads: null })
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true

    const onDownload = (event) => {
      if (!Number.isFinite(event.detail)) return
      setStats((previous) => ({ ...previous, downloads: event.detail }))
    }

    window.addEventListener(DOWNLOAD_EVENT, onDownload)

    Promise.all([getVisitCount(), getDownloadCount()])
      .then(([visits, downloads]) => {
        if (active) setStats({ visits, downloads })
      })
      .catch(() => {
        if (active) setError(true)
      })

    return () => {
      active = false
      window.removeEventListener(DOWNLOAD_EVENT, onDownload)
    }
  }, [])

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3" aria-label="Live portfolio counters">
      <div className="flex items-baseline gap-2" title="Total site visits">
        <Eye size={14} className="self-center text-neon" aria-hidden="true" />
        <span className="font-mono text-lg font-semibold text-white">{format(stats.visits)}</span>
        <span className="text-xs text-slate-500">site visits</span>
      </div>
      <div className="flex items-baseline gap-2" title="Resume downloads">
        <Download size={14} className="self-center text-[#8FBCFF]" aria-hidden="true" />
        <span className="font-mono text-lg font-semibold text-white">{format(stats.downloads)}</span>
        <span className="text-xs text-slate-500">resume downloads</span>
      </div>
      <span
        className={`flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] ${
          error ? 'text-slate-600' : 'text-neon/70'
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${error ? 'bg-slate-700' : 'bg-neon shadow-[0_0_8px_#00FF9C]'}`} />
        {error ? 'counters unavailable' : 'live'}
      </span>
    </div>
  )
}
