export function fmtL(n) {
  const v = Math.round(n || 0)
  if (v >= 10000000) return `₹${(v / 10000000).toFixed(1)} Cr`
  if (v >= 100000) return `₹${(v / 100000).toFixed(1)} L`
  return `₹${v.toLocaleString('en-IN')}`
}

export function fmtDate(date = new Date()) {
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function fmtNum(n) {
  return Math.round(n || 0).toLocaleString('en-IN')
}
