export type TipoRede = 'movel' | 'b2b' | 'colar'
export type TipoPonta = 'A' | 'B'
export type TipoMedicao = 'TX' | 'RX'

export interface RotaSalva {
  cabo: string
  andar: string
  fl: string
  bt: string
  sub: string
  ct: string
  pos1: string
  pos2: string
  enlace: string
  ts: number
}

export interface FormMovel {
  ta: string
  siteA: string
  siteB: string
  cabo: string
  andar: string
  fl: string
  bt: string
  sub: string
  ct: string
  pos1: string
  pos2: string
  enlace: string
  tipo1: TipoMedicao
  val1: string
  km1: string
  aten1: boolean
  aten1Text: string
  tipo2: TipoMedicao
  val2: string
  km2: string
  aten2: boolean
  aten2Text: string
  obs: string
}

export interface FormB2B {
  bd: string
  cliente: string
  siteA: string
  siteB: string
  andar: string
  cabo: string
  fl: string
  bt: string
  sub: string
  ct: string
  pos: string
  enlace: string
  tx: string
  rx: string
  km: string
  obs: string
}

export interface FormColar {
  tipo: TipoRede
  ponta: TipoPonta
  texto: string
}
