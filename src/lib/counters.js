import { counters } from '../data/portfolio'

const VISIT_SESSION_KEY = 'rishu-portfolio-visit-counted'
const DOWNLOAD_EVENT = 'resume-downloads-updated'

async function requestCount(action, key) {
  const response = await fetch(`${counters.baseUrl}/${action}/${encodeURIComponent(key)}`, {
    cache: 'no-store',
  })
  if (action === 'get' && response.status === 404) return 0
  if (!response.ok) throw new Error('Counter service unavailable')
  const data = await response.json()
  const value = Number(data.value)
  if (!Number.isFinite(value)) throw new Error('Invalid counter response')
  return value
}

let visitRequest = null

function wasVisitCounted() {
  try {
    return window.sessionStorage.getItem(VISIT_SESSION_KEY) === '1'
  } catch {
    return false
  }
}

function markVisitCounted() {
  try {
    window.sessionStorage.setItem(VISIT_SESSION_KEY, '1')
  } catch {
    return false
  }
  return true
}

export function getVisitCount() {
  if (!visitRequest) {
    visitRequest = (async () => {
      const counted = wasVisitCounted()
      const value = await requestCount(counted ? 'get' : 'hit', counters.visitsKey)
      if (!counted) markVisitCounted()
      return value
    })().catch((error) => {
      visitRequest = null
      throw error
    })
  }
  return visitRequest
}

export function getDownloadCount() {
  return requestCount('get', counters.downloadsKey)
}

export function recordResumeDownload() {
  requestCount('hit', counters.downloadsKey)
    .then((value) => {
      window.dispatchEvent(new CustomEvent(DOWNLOAD_EVENT, { detail: value }))
    })
    .catch(() => {})
}

export { DOWNLOAD_EVENT }
