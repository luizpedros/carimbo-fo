import React, { useState } from 'react'
import { Field, Input, Select, Row2, Row3, SectionTitle } from './Field'
import Resultado from './Resultado'
import type { FormB2B as FormB2BType } from '../types'
import { rxFmt, CABOS, ANDARES } from '../utils'
import styles from './Form.module.css'

const INITIAL: FormB2BType = {
  bd:'', cliente:'', siteA:'', siteB:'', andar:'', cabo:'',
  fl:'', bt:'', sub:'', ct:'', pos:'', enlace:'', tx:'', rx:'', km:'', obs:''
}

interface Props {
  initialData?: Record<string, string>
}

const FormB2B: React.FC<Props> = ({ initialData = {} }) => {
  const [form, setForm] = useState<FormB2BType>({ ...INITIAL, ...initialData })
  const [resultado, setResultado] = useState('')

  const set = (field: keyof FormB2BType, value: string) =>
    setForm(prev => ({ ...prev, [field]: value }))

  const gerar = () => {
    const { bd, cliente, siteA, siteB, andar, cabo, fl, bt, sub, ct, pos, enlace, tx, rx, km, obs } = form

    let txt = `EM ${siteA || '___'}\n\nBD: ${bd || '___'}`
    if (cliente) txt += `\n\nEM ${cliente.toUpperCase()}`
    txt += `\n\nTRECHO: ${siteA || '___'} X ${cliente || siteB || '___'}`
    if (andar) txt += `\nANDAR: ${andar}`
    if (cabo) txt += `\nCABO: ${cabo}`
    if (fl) txt += `\nFL: ${fl}`
    if (bt) txt += `\nBT: ${bt}`
    if (sub) txt += `\nSUB/DGO: ${sub}`
    if (ct) txt += `\nCT: ${ct}`
    if (pos) txt += `\nPOS: ${pos}`
    if (enlace) txt += `\nENLACE: ${enlace}`
    txt += '\n'
    if (pos) {
      txt += `\nPOS: ${pos}`
      txt += `\nTX: ${tx ? tx + 'DBM' : ''}`
      txt += `\nRX: ${rx ? rxFmt(rx.toUpperCase()) : ''}`
    }
    if (km) txt += `\nKM: ${km}M ❌`
    if (obs) txt += `\n\nOBS: ${obs}`

    setResultado(txt)
  }

  const limpar = () => { setForm(INITIAL); setResultado('') }

  return (
    <div className={styles.wrap}>
      <Field label="Número do BD">
        <Input placeholder="Ex: 6720315" value={form.bd} onChange={e => set('bd', e.target.value)} />
      </Field>
      <Field label="Nome do Cliente">
        <Input placeholder="Ex: BANCO SANTANDER" value={form.cliente} onChange={e => set('cliente', e.target.value)} />
      </Field>

      <SectionTitle>Rota</SectionTitle>
      <Row2>
        <Field label="Site Origem">
          <Input placeholder="Ex: TCE" value={form.siteA} onChange={e => set('siteA', e.target.value.toUpperCase())} />
        </Field>
        <Field label="Cliente/Destino">
          <Input placeholder="Ex: SANTANDER" value={form.siteB} onChange={e => set('siteB', e.target.value)} />
        </Field>
      </Row2>

      <SectionTitle>DGO / Posição</SectionTitle>
      <Row2>
        <Field label="Andar">
          <Input placeholder="Ex: 6° ANDAR" list="andares-b2b" value={form.andar} onChange={e => set('andar', e.target.value)} />
          <datalist id="andares-b2b">{ANDARES.map(a => <option key={a} value={a} />)}</datalist>
        </Field>
        <Field label="Cabo">
          <Input placeholder="Ex: CFOA 144" list="cabos-b2b" value={form.cabo} onChange={e => set('cabo', e.target.value)} />
          <datalist id="cabos-b2b">{CABOS.map(c => <option key={c} value={c} />)}</datalist>
        </Field>
      </Row2>
      <Row3>
        <Field label="FL"><Input placeholder="Ex: 8B" value={form.fl} onChange={e => set('fl', e.target.value)} /></Field>
        <Field label="BT"><Input placeholder="Ex: 51-55" value={form.bt} onChange={e => set('bt', e.target.value)} /></Field>
        <Field label="SUB/DGO"><Input placeholder="Ex: 05" value={form.sub} onChange={e => set('sub', e.target.value)} /></Field>
      </Row3>
      <Row3>
        <Field label="CT"><Input placeholder="Ex: 11" value={form.ct} onChange={e => set('ct', e.target.value)} /></Field>
        <Field label="POS"><Input placeholder="Ex: 10" value={form.pos} onChange={e => set('pos', e.target.value)} /></Field>
        <Field label="Enlace"><Input placeholder="Ex: 10.687KM" value={form.enlace} onChange={e => set('enlace', e.target.value)} /></Field>
      </Row3>

      <SectionTitle>Medição</SectionTitle>
      <Row2>
        <Field label="TX"><Input placeholder="Ex: -7.34" value={form.tx} onChange={e => set('tx', e.target.value)} /></Field>
        <Field label="RX"><Input placeholder="LOS ou valor" value={form.rx} onChange={e => set('rx', e.target.value)} /></Field>
      </Row2>
      <Field label="KM Rompimento">
        <Input placeholder="Ex: 1.568" value={form.km} onChange={e => set('km', e.target.value)} />
      </Field>
      <Field label="Observação">
        <Input placeholder="Opcional" value={form.obs} onChange={e => set('obs', e.target.value)} />
      </Field>

      <button className={styles.btnGerar} onClick={gerar}>⚡ Gerar Pré-Carimbo</button>
      <button className={styles.btnLimpar} onClick={limpar}>✕ Limpar</button>

      {resultado && <Resultado texto={resultado} />}
    </div>
  )
}

export default FormB2B
