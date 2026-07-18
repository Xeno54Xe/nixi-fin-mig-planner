export function expandIPv6(addr) {
  // Handle :: expansion
  let parts = addr.split('::')
  if (parts.length > 2) return null
  let left = parts[0] ? parts[0].split(':') : []
  let right = parts.length === 2 && parts[1] ? parts[1].split(':') : []
  const missing = 8 - left.length - right.length
  const middle = Array(missing).fill('0000')
  const full = [...left, ...middle, ...right]
  if (full.length !== 8) return null
  return full.map(g => g.padStart(4, '0')).join(':')
}

export function compressIPv6(full) {
  // Remove leading zeros in each group
  let parts = full.split(':').map(g => g.replace(/^0+/, '') || '0')
  // Find longest run of zeros
  let bestStart = -1, bestLen = 0, curStart = -1, curLen = 0
  for (let i = 0; i < parts.length; i++) {
    if (parts[i] === '0') {
      if (curStart === -1) { curStart = i; curLen = 1 }
      else curLen++
      if (curLen > bestLen) { bestStart = curStart; bestLen = curLen }
    } else { curStart = -1; curLen = 0 }
  }
  if (bestLen > 1) {
    parts.splice(bestStart, bestLen, '')
    if (bestStart === 0) parts.unshift('')
    if (bestStart + bestLen === 8) parts.push('')
  }
  return parts.join(':')
}

export function getAddressType(fullAddr) {
  const groups = fullAddr.split(':').map(g => parseInt(g, 16))
  if (groups.every(g => g === 0)) return { type: 'Unspecified', scope: 'N/A' }
  if (groups.slice(0, 7).every(g => g === 0) && groups[7] === 1) return { type: 'Loopback', scope: 'Host' }
  if ((groups[0] & 0xffc0) === 0xfe80) return { type: 'Link-local', scope: 'Link' }
  if ((groups[0] & 0xfe00) === 0xfc00) return { type: 'Unique Local', scope: 'Organization' }
  if ((groups[0] & 0xff00) === 0xff00) return { type: 'Multicast', scope: 'Varies' }
  if ((groups[0] & 0xe000) === 0x2000) return { type: 'Global Unicast', scope: 'Global' }
  return { type: 'Unknown', scope: 'Unknown' }
}

export function getIPv6PTR(fullAddr) {
  const hex = fullAddr.replace(/:/g, '')
  return hex.split('').reverse().join('.') + '.ip6.arpa'
}

export function validateIPv6(addr) {
  if (!addr || addr.trim() === '') return { valid: false, reason: 'Empty address' }
  const trimmed = addr.trim()

  // Check for mixed IPv4/IPv6 (simplified: reject for now)
  const colonCount = (trimmed.match(/:/g) || []).length
  const doubleColon = (trimmed.match(/::/g) || []).length

  if (doubleColon > 1) return { valid: false, reason: 'Multiple :: found' }
  if (colonCount < 2) return { valid: false, reason: 'Too few colons' }
  if (colonCount > 7) return { valid: false, reason: 'Too many colons' }

  const expanded = expandIPv6(trimmed)
  if (!expanded) return { valid: false, reason: 'Invalid address format' }

  const groups = expanded.split(':')
  if (groups.length !== 8) return { valid: false, reason: 'Wrong number of groups' }
  for (const g of groups) {
    if (!/^[0-9a-fA-F]{1,4}$/.test(g)) return { valid: false, reason: `Invalid hex group: ${g}` }
  }

  const compressed = compressIPv6(expanded)
  const { type, scope } = getAddressType(expanded)
  const prefix64 = expanded.split(':').slice(0, 4).join(':') + '::/64'
  const ptr = getIPv6PTR(expanded)

  return { valid: true, expanded, compressed, type, scope, prefix64, ptr }
}
