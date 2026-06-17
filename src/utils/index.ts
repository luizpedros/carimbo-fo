import type { RotaSalva } from '../types'

export const SITES: string[] = [
  'TGMDF','EMADF','PLSDF','SAMDF','TCODF','TCEDF','TTCDF','BSIDF','ACLDF',
  'SS6DF','RSMDF','B02DF','PLDDF','RBZDF','SIADF','CSBDF','BDTDF','PBCDF',
  'BSADF','TAGDF','GMGDF','SACDF','CRDDF','ARDDF','CLQDF','VPZDF','VAADF',
  'VGRDF','RTGDF','PBIDF','TC1DF','TC4DF','TCRDF','BVUDF','JIGSDF',
  'TGM','EMA','PLS','SAM','TCO','TCE','TTC','BSI','ACL','SS6','RSM',
  'B02','PLD','RBZ','SIA','CSB','BDT','PBC','BSA','TAG','GMG','SAC',
  'CRD','ARD','CLQ','VPZ','VAA','VGR','RTG','PBI','TC1','TC4','TCR','BVU'
]

export const CABOS: string[] = [
  'CBLI 12FO','CBLI 24FO','CBLI 36FO','CBLI 48FO','CBLI 72FO','CBLI 96FO',
  'CFOA 12FO','CFOA 24FO','CFOA 48FO','CFOA 72FO','CFOA 96FO','CFOA 144FO','CFOA 288FO'
]

export const ANDARES: string[] = [
  'TÉRREO','1° ANDAR','2° ANDAR','3° ANDAR','4° ANDAR','5° ANDAR',
  '6° ANDAR','7° ANDAR','8° ANDAR','COBERTURA','SUBSOLO','CONTAINER',
  'GAB 1','GAB 2','GAB 3','SALA TÉCNICA'
]

export function rxFmt(rx: string): string {
  if (!rx) return ''
  const upper = rx.toUpperCase()
  if (upper === 'LOS' || upper === 'LOSS') return 'LOS ❌'
  const n = parseFloat(rx.replace(',', '.'))
  if (!isNaN(n) && n > -13) return `${rx}DBM ⚠️ ATENUADO`
  if (!isNaN(n)) return `${rx}DBM ✅`
  return rx
}

export function getRota(chave: string): RotaSalva | null {
  try {
    const d = localStorage.getItem(`rota_${chave}`)
    return d ? JSON.parse(d) : null
  } catch {
    return null
  }
}

export function salvarRota(chave: string, dados: Omit<RotaSalva, 'ts'>): void {
  try {
    localStorage.setItem(`rota_${chave}`, JSON.stringify({ ...dados, ts: Date.now() }))
  } catch {
    console.error('Erro ao salvar rota')
  }
}

export function getTodasRotas(): { chave: string; dados: RotaSalva }[] {
  const r: { chave: string; dados: RotaSalva }[] = []
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k?.startsWith('rota_')) {
      try {
        r.push({ chave: k.replace('rota_', ''), dados: JSON.parse(localStorage.getItem(k)!) })
      } catch { /* skip */ }
    }
  }
  return r.sort((a, b) => (b.dados.ts || 0) - (a.dados.ts || 0))
}

export function delRota(chave: string): void {
  localStorage.removeItem(`rota_${chave}`)
}
