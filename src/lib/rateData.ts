// Demo rates for illustration purposes only.
// In production these should be sourced from a live rates API.

export const AIR_FREIGHT_RATES: Record<string, Record<string, {
  min: number
  breakRates: { upTo: number; ratePerKg: number }[]
  fuelSurcharge: number
  transitDays: string
}>> = {
  Dhaka: {
    Dubai: {
      min: 85,
      breakRates: [
        { upTo: 45, ratePerKg: 3.8 },
        { upTo: 100, ratePerKg: 3.2 },
        { upTo: 300, ratePerKg: 2.8 },
        { upTo: 500, ratePerKg: 2.5 },
        { upTo: 99999, ratePerKg: 2.2 },
      ],
      fuelSurcharge: 0.22,
      transitDays: '2–3 days',
    },
    London: {
      min: 120,
      breakRates: [
        { upTo: 45, ratePerKg: 5.5 },
        { upTo: 100, ratePerKg: 4.8 },
        { upTo: 300, ratePerKg: 4.2 },
        { upTo: 500, ratePerKg: 3.8 },
        { upTo: 99999, ratePerKg: 3.4 },
      ],
      fuelSurcharge: 0.25,
      transitDays: '3–5 days',
    },
    'New York': {
      min: 150,
      breakRates: [
        { upTo: 45, ratePerKg: 6.2 },
        { upTo: 100, ratePerKg: 5.5 },
        { upTo: 300, ratePerKg: 4.9 },
        { upTo: 500, ratePerKg: 4.4 },
        { upTo: 99999, ratePerKg: 3.9 },
      ],
      fuelSurcharge: 0.28,
      transitDays: '4–6 days',
    },
    Singapore: {
      min: 75,
      breakRates: [
        { upTo: 45, ratePerKg: 2.9 },
        { upTo: 100, ratePerKg: 2.5 },
        { upTo: 300, ratePerKg: 2.2 },
        { upTo: 500, ratePerKg: 1.9 },
        { upTo: 99999, ratePerKg: 1.7 },
      ],
      fuelSurcharge: 0.18,
      transitDays: '2–3 days',
    },
    Toronto: {
      min: 160,
      breakRates: [
        { upTo: 45, ratePerKg: 6.5 },
        { upTo: 100, ratePerKg: 5.8 },
        { upTo: 300, ratePerKg: 5.2 },
        { upTo: 500, ratePerKg: 4.7 },
        { upTo: 99999, ratePerKg: 4.2 },
      ],
      fuelSurcharge: 0.27,
      transitDays: '5–7 days',
    },
    Sydney: {
      min: 140,
      breakRates: [
        { upTo: 45, ratePerKg: 5.8 },
        { upTo: 100, ratePerKg: 5.1 },
        { upTo: 300, ratePerKg: 4.6 },
        { upTo: 500, ratePerKg: 4.1 },
        { upTo: 99999, ratePerKg: 3.7 },
      ],
      fuelSurcharge: 0.26,
      transitDays: '4–6 days',
    },
  },
  Chittagong: {
    Dubai: {
      min: 90,
      breakRates: [
        { upTo: 45, ratePerKg: 4.0 },
        { upTo: 100, ratePerKg: 3.4 },
        { upTo: 300, ratePerKg: 3.0 },
        { upTo: 500, ratePerKg: 2.7 },
        { upTo: 99999, ratePerKg: 2.4 },
      ],
      fuelSurcharge: 0.22,
      transitDays: '2–4 days',
    },
    London: {
      min: 130,
      breakRates: [
        { upTo: 45, ratePerKg: 5.8 },
        { upTo: 100, ratePerKg: 5.1 },
        { upTo: 300, ratePerKg: 4.5 },
        { upTo: 500, ratePerKg: 4.0 },
        { upTo: 99999, ratePerKg: 3.6 },
      ],
      fuelSurcharge: 0.25,
      transitDays: '4–6 days',
    },
  },
}

export const SEA_LCL_RATES: Record<string, Record<string, {
  ratePerCBM: number
  minCBM: number
  originCharges: number
  destinationCharges: number
  transitDays: string
}>> = {
  Chittagong: {
    Dubai: { ratePerCBM: 65, minCBM: 1, originCharges: 80, destinationCharges: 120, transitDays: '18–22 days' },
    Jeddah: { ratePerCBM: 70, minCBM: 1, originCharges: 80, destinationCharges: 130, transitDays: '20–25 days' },
    'Felixstowe (UK)': { ratePerCBM: 120, minCBM: 1, originCharges: 80, destinationCharges: 200, transitDays: '28–35 days' },
    'New York': { ratePerCBM: 150, minCBM: 1, originCharges: 80, destinationCharges: 220, transitDays: '30–38 days' },
    Singapore: { ratePerCBM: 45, minCBM: 1, originCharges: 70, destinationCharges: 90, transitDays: '12–16 days' },
    Rotterdam: { ratePerCBM: 130, minCBM: 1, originCharges: 80, destinationCharges: 190, transitDays: '26–32 days' },
  },
}

export const SEA_FCL_RATES: Record<string, Record<string, Record<string, number>>> = {
  Chittagong: {
    Dubai: { '20FT': 850, '40FT': 1400, '40HQ': 1450, '45HQ': 1600, OpenTop: 1800, FlatRack: 2000, Reefer: 2500 },
    Jeddah: { '20FT': 950, '40FT': 1550, '40HQ': 1600, '45HQ': 1750, OpenTop: 1900, FlatRack: 2100, Reefer: 2700 },
    'Felixstowe (UK)': { '20FT': 1800, '40FT': 3000, '40HQ': 3100, '45HQ': 3400, OpenTop: 3800, FlatRack: 4200, Reefer: 5000 },
    'New York': { '20FT': 2200, '40FT': 3800, '40HQ': 3900, '45HQ': 4300, OpenTop: 4600, FlatRack: 5000, Reefer: 6000 },
    Rotterdam: { '20FT': 1700, '40FT': 2800, '40HQ': 2900, '45HQ': 3200, OpenTop: 3600, FlatRack: 4000, Reefer: 4800 },
    Singapore: { '20FT': 500, '40FT': 850, '40HQ': 880, '45HQ': 1000, OpenTop: 1200, FlatRack: 1400, Reefer: 1800 },
  },
}

export const FCL_TRANSIT: Record<string, Record<string, string>> = {
  Chittagong: {
    Dubai: '12–16 days',
    Jeddah: '14–18 days',
    'Felixstowe (UK)': '25–30 days',
    'New York': '28–35 days',
    Rotterdam: '24–28 days',
    Singapore: '8–12 days',
  },
}

export const FCL_SURCHARGES = {
  BAF: 0.12,
  CAF: 0.05,
  originTHC: 180,
  destinationTHC: 200,
}

export const EXPRESS_RATES: {
  zones: Record<string, string[]>
  ratePerKg: Record<string, { document: number; nonDocument: number; min: number }>
  fuelSurcharge: number
  remoteAreaSurcharge: number
  volumetricDivisor: number
} = {
  zones: {
    Zone1: ['India', 'Sri Lanka', 'Nepal', 'Bhutan', 'Maldives'],
    Zone2: ['UAE', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Bahrain', 'Oman', 'Singapore', 'Malaysia', 'Thailand'],
    Zone3: ['UK', 'Germany', 'France', 'Netherlands', 'Italy', 'Spain', 'Turkey'],
    Zone4: ['USA', 'Canada', 'Australia', 'Japan', 'South Korea', 'China'],
    Zone5: ['Brazil', 'South Africa', 'Argentina', 'Mexico', 'Nigeria'],
  },
  ratePerKg: {
    Zone1: { document: 8.0, nonDocument: 10.0, min: 18 },
    Zone2: { document: 12.0, nonDocument: 15.0, min: 25 },
    Zone3: { document: 18.0, nonDocument: 22.0, min: 35 },
    Zone4: { document: 22.0, nonDocument: 27.0, min: 40 },
    Zone5: { document: 28.0, nonDocument: 35.0, min: 55 },
  },
  fuelSurcharge: 0.2,
  remoteAreaSurcharge: 15,
  volumetricDivisor: 5000,
}

export const D2D_RATES: Record<string, Record<string, Record<string, {
  perKg: number
  perCBM: number
  minCharge: number
  incotermsAdder: Record<string, number>
  transitDays: string
}>>> = {
  Dhaka: {
    Dubai: {
      general: {
        perKg: 4.5,
        perCBM: 180,
        minCharge: 120,
        incotermsAdder: { EXW: 0.15, FOB: 0.05, CIF: 0, DAP: 0.08, DDP: 0.18 },
        transitDays: '5–8 days',
      },
    },
    London: {
      general: {
        perKg: 7.5,
        perCBM: 300,
        minCharge: 200,
        incotermsAdder: { EXW: 0.15, FOB: 0.05, CIF: 0, DAP: 0.1, DDP: 0.22 },
        transitDays: '7–12 days',
      },
    },
    'New York': {
      general: {
        perKg: 9.0,
        perCBM: 360,
        minCharge: 250,
        incotermsAdder: { EXW: 0.15, FOB: 0.05, CIF: 0, DAP: 0.12, DDP: 0.25 },
        transitDays: '8–14 days',
      },
    },
  },
}

export const ORIGINS = ['Dhaka', 'Chittagong', 'Sylhet']
export const AIR_DESTINATIONS = ['Dubai', 'London', 'New York', 'Singapore', 'Toronto', 'Sydney']
export const SEA_DESTINATIONS = ['Dubai', 'Jeddah', 'Felixstowe (UK)', 'New York', 'Rotterdam', 'Singapore']
export const D2D_DESTINATIONS = ['Dubai', 'London', 'New York']
export const EXPRESS_DESTINATION_ZONES = [
  { label: 'Zone 1 — India, Sri Lanka, Nepal...', value: 'Zone1' },
  { label: 'Zone 2 — UAE, Singapore, Malaysia...', value: 'Zone2' },
  { label: 'Zone 3 — UK, Germany, France...', value: 'Zone3' },
  { label: 'Zone 4 — USA, Canada, Australia...', value: 'Zone4' },
  { label: 'Zone 5 — Brazil, South Africa...', value: 'Zone5' },
]
export const CONTAINER_TYPES: { value: string; label: string }[] = [
  { value: '20FT', label: "20' Standard (20FT)" },
  { value: '40FT', label: "40' Standard (40FT)" },
  { value: '40HQ', label: "40' High Cube (40HQ)" },
  { value: '45HQ', label: "45' High Cube (45HQ)" },
  { value: 'OpenTop', label: 'Open Top' },
  { value: 'FlatRack', label: 'Flat Rack' },
  { value: 'Reefer', label: 'Reefer (Temperature Controlled)' },
]
export const INCOTERMS: string[] = ['EXW', 'FOB', 'CIF', 'DAP', 'DDP']

export const INCOTERMS_INFO: Record<string, string> = {
  EXW: 'Ex Works — buyer handles all transport',
  FOB: 'Free On Board — seller delivers to port',
  CIF: 'Cost + Insurance + Freight to destination port',
  DAP: 'Delivered At Place — seller delivers to destination',
  DDP: 'Delivered Duty Paid — seller handles everything including customs',
}
