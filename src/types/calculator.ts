export type ShipmentType = 'air' | 'sea-lcl' | 'sea-fcl' | 'express' | 'd2d'
export type IncotermsType = 'EXW' | 'FOB' | 'CIF' | 'DAP' | 'DDP'
export type ContainerType = '20FT' | '40FT' | '40HQ' | '45HQ' | 'OpenTop' | 'FlatRack' | 'Reefer'
export type ExpressZone = 'Zone1' | 'Zone2' | 'Zone3' | 'Zone4' | 'Zone5'

export interface AirFreightInput {
  origin: string
  destination: string
  actualWeight: number
  length: number
  width: number
  height: number
  pieces: number
}

export interface SeaLCLInput {
  origin: string
  destination: string
  weightKg: number
  lengthCm: number
  widthCm: number
  heightCm: number
  pieces: number
}

export interface SeaFCLInput {
  origin: string
  destination: string
  containerType: ContainerType
  commodity: string
}

export interface ExpressInput {
  origin: string
  destination: string
  actualWeight: number
  length: number
  width: number
  height: number
  isDocument: boolean
  pieces: number
}

export interface D2DInput {
  origin: string
  destination: string
  weightKg: number
  cbm: number
  incoterms: IncotermsType
  commodity: string
}

export interface RateBreakdownItem {
  label: string
  value: string
  note?: string
}

export interface RateResult {
  shipmentType: ShipmentType
  origin?: string
  destination?: string
  chargeableWeight?: number
  volumetricWeight?: number
  actualWeight?: number
  cbm?: number
  estimatedCost: {
    min: number
    max: number
    currency: 'USD'
  }
  breakdown: RateBreakdownItem[]
  transitTime: string
  disclaimer: string
}
