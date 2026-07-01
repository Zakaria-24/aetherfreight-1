import type {
  AirFreightInput,
  D2DInput,
  ExpressInput,
  RateResult,
  SeaFCLInput,
  SeaLCLInput,
  ShipmentType,
} from '@/types/calculator'
import {
  AIR_FREIGHT_RATES,
  D2D_RATES,
  EXPRESS_RATES,
  FCL_SURCHARGES,
  FCL_TRANSIT,
  SEA_FCL_RATES,
  SEA_LCL_RATES,
} from '@/lib/rateData'

function fallbackRate(type: ShipmentType, origin: string, destination: string): RateResult {
  return {
    shipmentType: type,
    origin,
    destination,
    estimatedCost: { min: 0, max: 0, currency: 'USD' },
    breakdown: [],
    transitTime: 'Contact us',
    disclaimer: 'Route not available in demo data. Please use the quote form for an accurate estimate.',
  }
}

export function calculateAirFreight(input: AirFreightInput): RateResult {
  const volumetricWeight = (input.length * input.width * input.height) / 6000
  const chargeableWeight = Math.max(input.actualWeight, volumetricWeight) * input.pieces

  const routeRates = AIR_FREIGHT_RATES[input.origin]?.[input.destination]
  if (!routeRates) return fallbackRate('air', input.origin, input.destination)

  const breakRate = routeRates.breakRates.find((b) => chargeableWeight <= b.upTo)
  const ratePerKg = breakRate?.ratePerKg ?? routeRates.breakRates[routeRates.breakRates.length - 1].ratePerKg

  const baseFreight = Math.max(chargeableWeight * ratePerKg, routeRates.min)
  const fuelCharge = baseFreight * routeRates.fuelSurcharge
  const total = baseFreight + fuelCharge

  return {
    shipmentType: 'air',
    origin: input.origin,
    destination: input.destination,
    chargeableWeight: Math.round(chargeableWeight * 100) / 100,
    volumetricWeight: Math.round(volumetricWeight * input.pieces * 100) / 100,
    actualWeight: input.actualWeight * input.pieces,
    estimatedCost: {
      min: Math.round(total * 0.92),
      max: Math.round(total * 1.08),
      currency: 'USD',
    },
    breakdown: [
      { label: 'Chargeable Weight', value: `${chargeableWeight.toFixed(2)} kg`, note: 'Higher of actual vs volumetric' },
      { label: 'Rate per kg', value: `$${ratePerKg.toFixed(2)}`, note: 'Weight break applied' },
      { label: 'Base Freight', value: `$${baseFreight.toFixed(2)}` },
      { label: `Fuel Surcharge (${(routeRates.fuelSurcharge * 100).toFixed(0)}%)`, value: `$${fuelCharge.toFixed(2)}` },
      { label: 'Estimated Total', value: `$${total.toFixed(2)}`, note: 'Excl. customs & local charges' },
    ],
    transitTime: routeRates.transitDays,
    disclaimer:
      'Estimated rate only. Final pricing depends on carrier availability, actual dimensions at pickup, fuel rate on shipment date, and applicable customs/local charges. Contact us for a confirmed quote.',
  }
}

export function calculateSeaLCL(input: SeaLCLInput): RateResult {
  const cbm = ((input.lengthCm * input.widthCm * input.heightCm) / 1000000) * input.pieces
  const weightTon = (input.weightKg * input.pieces) / 1000
  const wm = Math.max(cbm, weightTon)

  const route = SEA_LCL_RATES[input.origin]?.[input.destination]
  if (!route) return fallbackRate('sea-lcl', input.origin, input.destination)

  const chargeableCBM = Math.max(wm, route.minCBM)
  const oceanFreight = chargeableCBM * route.ratePerCBM
  const total = oceanFreight + route.originCharges + route.destinationCharges

  return {
    shipmentType: 'sea-lcl',
    origin: input.origin,
    destination: input.destination,
    cbm: Math.round(cbm * 1000) / 1000,
    estimatedCost: {
      min: Math.round(total * 0.9),
      max: Math.round(total * 1.1),
      currency: 'USD',
    },
    breakdown: [
      { label: 'Volume (CBM)', value: `${cbm.toFixed(3)} CBM` },
      { label: 'Weight (Ton)', value: `${weightTon.toFixed(3)} Ton` },
      { label: 'Chargeable (W/M)', value: `${chargeableCBM.toFixed(3)}`, note: 'Higher of CBM or Ton' },
      { label: 'Ocean Freight', value: `$${oceanFreight.toFixed(2)}` },
      { label: 'Origin Charges (Est.)', value: `$${route.originCharges}` },
      { label: 'Destination Charges (Est.)', value: `$${route.destinationCharges}` },
      { label: 'Estimated Total', value: `$${total.toFixed(2)}` },
    ],
    transitTime: route.transitDays,
    disclaimer:
      'Estimated rate only. LCL rates fluctuate based on vessel space, port congestion, and surcharges. Customs duties, delivery charges, and documentation fees not included.',
  }
}

export function calculateSeaFCL(input: SeaFCLInput): RateResult {
  const oceanRate = SEA_FCL_RATES[input.origin]?.[input.destination]?.[input.containerType]
  if (!oceanRate) return fallbackRate('sea-fcl', input.origin, input.destination)

  const baf = oceanRate * FCL_SURCHARGES.BAF
  const caf = oceanRate * FCL_SURCHARGES.CAF
  const total = oceanRate + baf + caf + FCL_SURCHARGES.originTHC + FCL_SURCHARGES.destinationTHC

  return {
    shipmentType: 'sea-fcl',
    origin: input.origin,
    destination: input.destination,
    estimatedCost: {
      min: Math.round(total * 0.92),
      max: Math.round(total * 1.08),
      currency: 'USD',
    },
    breakdown: [
      { label: 'Container Type', value: input.containerType },
      { label: 'Ocean Freight', value: `$${oceanRate}` },
      { label: `BAF (${(FCL_SURCHARGES.BAF * 100).toFixed(0)}%)`, value: `$${baf.toFixed(2)}` },
      { label: `CAF (${(FCL_SURCHARGES.CAF * 100).toFixed(0)}%)`, value: `$${caf.toFixed(2)}` },
      { label: 'Origin THC', value: `$${FCL_SURCHARGES.originTHC}` },
      { label: 'Destination THC', value: `$${FCL_SURCHARGES.destinationTHC}` },
      { label: 'Estimated Total', value: `$${total.toFixed(2)}` },
    ],
    transitTime: FCL_TRANSIT[input.origin]?.[input.destination] ?? '15–35 days',
    disclaimer:
      'FCL rates are subject to carrier tariff changes, peak season surcharges, and port congestion charges. Customs clearance, inland transport, and documentation fees are not included.',
  }
}

export function calculateExpress(input: ExpressInput): RateResult {
  const volumetricWeight = (input.length * input.width * input.height) / EXPRESS_RATES.volumetricDivisor
  const chargeableWeight = Math.max(input.actualWeight, volumetricWeight) * input.pieces

  let zone = 'Zone2'
  for (const [z, countries] of Object.entries(EXPRESS_RATES.zones)) {
    if (countries.some((c) => input.destination.toLowerCase().includes(c.toLowerCase()))) {
      zone = z
      break
    }
  }

  const zoneRate = EXPRESS_RATES.ratePerKg[zone]
  const baseRate = input.isDocument ? zoneRate.document : zoneRate.nonDocument
  const baseFreight = Math.max(chargeableWeight * baseRate, zoneRate.min)
  const fuelCharge = baseFreight * EXPRESS_RATES.fuelSurcharge
  const total = baseFreight + fuelCharge

  return {
    shipmentType: 'express',
    origin: input.origin,
    destination: input.destination,
    chargeableWeight: Math.round(chargeableWeight * 100) / 100,
    estimatedCost: {
      min: Math.round(total * 0.9),
      max: Math.round(total * 1.1),
      currency: 'USD',
    },
    breakdown: [
      { label: 'Zone', value: zone },
      { label: 'Shipment Type', value: input.isDocument ? 'Document' : 'Non-Document' },
      { label: 'Chargeable Weight', value: `${chargeableWeight.toFixed(2)} kg` },
      { label: 'Rate per kg', value: `$${baseRate.toFixed(2)}` },
      { label: 'Base Freight', value: `$${baseFreight.toFixed(2)}` },
      { label: `Fuel Surcharge (${(EXPRESS_RATES.fuelSurcharge * 100).toFixed(0)}%)`, value: `$${fuelCharge.toFixed(2)}` },
      { label: 'Estimated Total', value: `$${total.toFixed(2)}` },
    ],
    transitTime:
      zone === 'Zone1' ? '1–2 days' : zone === 'Zone2' ? '2–3 days' : zone === 'Zone3' ? '3–5 days' : '5–7 days',
    disclaimer:
      'Express rates include fuel surcharge. Remote area surcharge ($15 flat) may apply. Customs duties, VAT, and import taxes at destination are not included.',
  }
}

export function calculateD2D(input: D2DInput): RateResult {
  const route = D2D_RATES[input.origin]?.[input.destination]?.general
  if (!route) return fallbackRate('d2d', input.origin, input.destination)

  const weightCost = input.weightKg * route.perKg
  const cbmCost = input.cbm * route.perCBM
  const baseCost = Math.max(Math.max(weightCost, cbmCost), route.minCharge)
  const incotermsAdder = route.incotermsAdder[input.incoterms] ?? 0
  const total = baseCost * (1 + incotermsAdder)

  return {
    shipmentType: 'd2d',
    origin: input.origin,
    destination: input.destination,
    estimatedCost: {
      min: Math.round(total * 0.9),
      max: Math.round(total * 1.12),
      currency: 'USD',
    },
    breakdown: [
      { label: 'Weight Cost', value: `$${weightCost.toFixed(2)}`, note: `${input.weightKg} kg × $${route.perKg}` },
      { label: 'Volume Cost', value: `$${cbmCost.toFixed(2)}`, note: `${input.cbm} CBM × $${route.perCBM}` },
      { label: 'Base Cost', value: `$${baseCost.toFixed(2)}`, note: 'Higher of weight/volume/minimum' },
      { label: `Incoterms Adder (${input.incoterms})`, value: `+${(incotermsAdder * 100).toFixed(0)}%` },
      { label: 'Estimated Total', value: `$${total.toFixed(2)}` },
    ],
    transitTime: route.transitDays,
    disclaimer:
      'D2D all-in estimated cost. Final price depends on actual pickup location, destination access, customs examination, and applicable import duties/taxes.',
  }
}
