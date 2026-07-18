export function calculate(state) {
  const {
    orgType, orgName, city,
    routers, firewalls, servers, devices, iot, apps,
    itStaffSelect, infraAge,
    ipv6Status, ispSupport, itBudgetLakhs, ipv4Block, natUsage,
    timeline, strategy, implMode, irinnBlock,
  } = state

  const laborMult = city === 'metro' ? 1.3 : city === 'tier2' ? 1.0 : 0.75
  const ageMult = infraAge === 'new' ? 0.5 : infraAge === 'mid' ? 1.0 : 1.4
  const statusDiscount = ipv6Status === 'dualstack' ? 0.5 : ipv6Status === 'partial' ? 0.7 : 1.0
  const itBudget = (parseFloat(itBudgetLakhs) || 50) * 100000
  const ipCount = ipv4Block === 'small' ? 128 : ipv4Block === 'medium' ? 2048 : ipv4Block === 'large' ? 16384 : 98304
  const itStaff = itStaffSelect === '1-5' ? 3 : itStaffSelect === '6-20' ? 13 : itStaffSelect === '21-50' ? 35 : 75

  const r = parseInt(routers) || 0
  const f = parseInt(firewalls) || 0
  const s = parseInt(servers) || 0
  const d = parseInt(devices) || 0
  const io = parseInt(iot) || 0
  const a = parseInt(apps) || 0

  // Hardware
  const hwRouter = Math.ceil(r * ageMult * statusDiscount) * 80000
  const hwFirewall = Math.ceil(f * ageMult * statusDiscount) * 150000
  const hwServer = Math.ceil(s * 0.3 * ageMult * statusDiscount) * 8000
  const hwIoT = Math.ceil(io * 0.6 * ageMult * statusDiscount) * 3500
  const hardware = hwRouter + hwFirewall + hwServer + hwIoT

  // Software
  const softMult = ipv6Status === 'none' ? 1.0 : 0.6
  const software = a * 25000 * softMult + s * 1500

  // Training
  const trainMult = ipv6Status === 'none' ? 1.0 : ipv6Status === 'partial' ? 0.5 : 0.2
  const training = Math.ceil(itStaff * 35000 * trainMult * laborMult)

  // Consulting
  const implBase = implMode === 'inhouse' ? 80000 : implMode === 'hybrid' ? 350000 : 800000
  const tlMult = timeline === 'fast' ? 1.6 : timeline === 'medium' ? 1.0 : 0.7
  const ispCost = ispSupport === 'none' ? 150000 * laborMult : ispSupport === 'partial' ? 60000 * laborMult : 0
  const consulting = Math.round(implBase * tlMult * laborMult + r * 5000 + f * 8000 + ispCost)

  // DNS
  const dns = s * 1200 + 40000

  // Security
  const security = f * 25000 + a * 8000 + 60000

  // IRINN
  const irinn = irinnBlock === 'yes' ? 85000 : irinnBlock === 'existing' ? 25000 : 0

  // Dual-stack overhead
  const stratMult = strategy === 'dualstack' ? 1.0 : strategy === 'tunnel' ? 0.7 : strategy === 'nat64' ? 0.5 : 0.3
  const tlOverhead = timeline === 'slow' ? 2.0 : timeline === 'medium' ? 1.2 : 0.7
  const dualOverhead = Math.round(itBudget * 0.08 * stratMult * tlOverhead)

  // Testing
  const testing = a * 15000 + s * 2000 + 50000

  // Totals
  const subtotal = hardware + software + training + consulting + dns + security + irinn + dualOverhead + testing
  const contingency = Math.round(subtotal * 0.15)
  const total = subtotal + contingency
  const low = Math.round(total * 0.8)
  const high = Math.round(total * 1.25)

  // Phases
  const phase1 = Math.round(hardware * 0.35 + training + consulting * 0.25 + irinn)
  const phase2 = Math.round(hardware * 0.45 + software + consulting * 0.45 + dns + testing * 0.60)
  const phase3 = Math.round(hardware * 0.20 + consulting * 0.30 + testing * 0.40 + security + dualOverhead + contingency)

  // ROI
  const natSaving = natUsage === 'heavy' ? itBudget * 0.12 : natUsage === 'light' ? itBudget * 0.05 : 0
  const secSaving = itBudget * 0.04
  const ipLeaseVal = ipCount * 600
  const annualBenefit = natSaving + secSaving + ipLeaseVal * 0.3
  const roiYears = annualBenefit > 0 ? (total / annualBenefit).toFixed(1) : null
  const net5yr = annualBenefit * 5 - total

  // Delay cost
  const delayCGNAT = natUsage === 'heavy' ? itBudget * 0.15 : natUsage === 'light' ? itBudget * 0.06 : 0
  const delayIPv4 = ipLeaseVal * 0.2
  const delayRisk = total * 0.05
  const totalDelay = delayCGNAT + delayIPv4 + delayRisk

  // Phase durations
  const phaseDurations = {
    fast: ['4–6 wks', '8–12 wks', '4–6 wks'],
    medium: ['6–10 wks', '16–24 wks', '8–14 wks'],
    slow: ['8–14 wks', '32–48 wks', '16–24 wks'],
  }
  const durations = phaseDurations[timeline] || phaseDurations.medium

  // Components for breakdown
  const components = [
    { name: 'Hardware upgrade/replacement', value: hardware, color: '#00d4aa' },
    { name: 'Software & app compatibility', value: software, color: '#0088ff' },
    { name: 'Consulting & implementation', value: consulting, color: '#9d6aff' },
    { name: 'Staff training (IPv6 cert.)', value: training, color: '#ffb340' },
    { name: 'Testing & QA', value: testing, color: '#ff6b35' },
    { name: 'Security policy updates', value: security, color: '#ff4050' },
    { name: 'DNS infrastructure upgrade', value: dns, color: '#4fc3f7' },
    { name: 'Dual-stack overhead', value: dualOverhead, color: '#81c784' },
    { name: 'IRINN affiliation & IPv6 block', value: irinn, color: '#e040fb' },
    { name: 'Contingency (15%)', value: contingency, color: '#546e7a' },
  ].sort((a, b) => b.value - a.value)

  return {
    hardware, software, training, consulting, dns, security,
    irinn, dualOverhead, testing, contingency,
    subtotal, total, low, high,
    phase1, phase2, phase3, durations,
    natSaving, secSaving, ipLeaseVal, annualBenefit, roiYears, net5yr,
    delayCGNAT, delayIPv4, delayRisk, totalDelay,
    components, itStaff, itBudget, ipCount,
    orgName, orgType, city, timeline, strategy,
  }
}
