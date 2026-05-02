export function trackLocalVisit() {
  if (typeof window === "undefined") return
  const key = "siteAnalytics"
  const current = JSON.parse(localStorage.getItem(key) || "{\"visits\":0,\"lastVisit\":null}")
  const next = { visits: Number(current.visits || 0) + 1, lastVisit: new Date().toISOString() }
  localStorage.setItem(key, JSON.stringify(next))
}

export function readLocalAnalytics() {
  if (typeof window === "undefined") return { visits: 0, lastVisit: null }
  return JSON.parse(localStorage.getItem("siteAnalytics") || "{\"visits\":0,\"lastVisit\":null}")
}
