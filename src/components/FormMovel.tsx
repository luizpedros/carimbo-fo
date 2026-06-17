import React, { useState } from 'react'
import { Field, Input, Select, Textarea, Row2, Row3, SectionTitle, Section } from './Field'
import Resultado from './Resultado'
import type { FormMovel as FormMovelType } from '../types'
import { rxFmt, salvarRota, getRota, CABOS, ANDARES } from '../utils'
import styles from './Form.module.css'

const INITIAL: FormMovelType = {
  ta:'', siteA:'', siteB:'', cabo:'', andar:'', fl:'', bt:'', sub:'', ct:'',
  pos1:'', pos2:'', enlace:'',
  tipo1:'TX', val1:'', km1:'', aten1:false, aten1Text:'',
  tipo2:'RX', val2:'', km2:'', aten2:false, aten2Text:'',
  obs:''
}

interface Props {
  initialData?: Record<string, string>
}

const FormMovel: React.FC<Props> = ({ initialData = {} }) => {
  const [form, setForm] = useState<FormMovelType>({ ...INITIAL, ...initialData })
  const [resultado, setResultado] = useState('')

  const set = (field: keyof FormMovelType, value: string | boolean) =>
    setForm(prev => ({ ...prev, [field]: value }))

  const checkRota = (siteA: string, siteB: string) => {
    if (!siteA || !siteB) return
    const rota = getRota(`${siteA}_${siteB}`)
    if (rota) {
      setForm(prev => ({ ...prev, ...rota }))
    }
  }

  const gerar = () => {
    const { ta, siteA, siteB, cabo, andar, fl, bt, sub, ct, pos1, pos2, enlace,
            tipo1, val1, km1, aten1, aten1Text, tipo2, val2, km2, aten2, aten2Text, obs } = form

    let dgoLine = ''
    if (fl) dgoLine += `FL: ${fl}`
    if (bt) dgoLine += (dgoLine ? ' | ' : '') + `BT: ${bt}`
    if (sub) dgoLine += (dgoLine ? ' | ' : '') + `SUB/DGO: ${sub}`
    if (ct) dgoLine += (dgoLine ? ' | ' : '') + `CT: ${ct}`

    let txt = `EM ${siteA || '___'}\n\nTA: ${ta || '___'}\n\nTRECHO: ${siteA || '___'} X ${siteB || '___'}`
    if (cabo) txt += `\nCABO: ${cabo}`
    if (andar) txt += `\nANDAR: ${andar}`
    if (dgoLine) txt += `\n${dgoLine}`
    if (pos1 && pos2) txt += `\nPOS: ${pos1}-${pos2}`
    if (enlace) txt += `\nENLACE: ${enlace}`
    txt += '\n'

    if (pos1) {
      txt += `\nPOS: ${pos1}`
      txt += tipo1 === 'TX' ? `\nTX: ${val1 ? val1 + 'DBM' : ''}` : `\nRX: ${val1 ? rxFmt(val1) : ''}`
      if (km1) txt += `\nKM: ${km1}M${val1.toUpperCase() === 'LOS' ? ' ❌' : ''}`
      if (aten1 && aten1Text) txt += `\n\nATENUAÇÕES:\n${aten1Text}`
    }
    if (pos2) {
      txt += `\n\nPOS: ${pos2}`
      txt += tipo2 === 'TX' ? `\nTX: ${val2 ? val2 + 'DBM' : ''}` : `\nRX: ${val2 ? rxFmt(val2) : ''}`
      if (km2) txt += `\nKM: ${km2}M${val2.toUpperCase() === 'LOS' ? ' ❌' : ''}`
      if (aten2 && aten2Text) txt += `\n\nATENUAÇÕES:\n${aten2Text}`
    }
    if (obs) txt += `\n\nOBS: ${obs}`

    if (siteA && siteB) {
      salvarRota(`${siteA}_${siteB}`, { cabo, andar, fl, bt, sub, ct, pos1, pos2, enlace })
    }

    setResultado(txt)
  }

  const limpar = () => { setForm(INITIAL); setResultado('') }

  return (
    <div className={styles.wrap}>
      <Field label="Número do TA">
        <Input placeholder="Ex: 362432686" value={form.ta} onChange={e => set('ta', e.target.value)} />
      </Field>

      <SectionTitle>Sites</SectionTitle>
      <Row2>
        <Field label="Site Atual">
          <Input placeholder="Ex: TGM" value={form.siteA}
            onChange={e => { set('siteA', e.target.value.toUpperCase()); checkRota(e.target.value.toUpperCase(), form.siteB) }} />
        </Field>
        <Field label="Site Destino">
          <Input placeholder="Ex: EMA" value={form.siteB}
            onChange={e => { set('siteB', e.target.value.toUpperCase()); checkRota(form.siteA, e.target.value.toUpperCase()) }} />
        </Field>
      </Row2>

      <SectionTitle>Cabo e Local</SectionTitle>
      <Row2>
        <Field label="Cabo">
          <Input placeholder="Ex: CBLI 12FO" list="cabos-list" value={form.cabo} onChange={e => set('cabo', e.target.value)} />
          <datalist id="cabos-list">{CABOS.map(c => <option key={c} value={c} />)}</datalist>
        </Field>
        <Field label="Andar">
          <Input placeholder="Ex: TÉRREO" list="andares-list" value={form.andar} onChange={e => set('andar', e.target.value)} />
          <datalist id="andares-list">{ANDARES.map(a => <option key={a} value={a} />)}</datalist>
        </Field>
      </Row2>

      <SectionTitle>DGO / Posições</SectionTitle>
      <Row3>
        <Field label="FL"><Input placeholder="Ex: 1B" value={form.fl} onChange={e => set('fl', e.target.value)} /></Field>
        <Field label="BT"><Input placeholder="Ex: 02" value={form.bt} onChange={e => set('bt', e.target.value)} /></Field>
        <Field label="SUB/DGO"><Input placeholder="Ex: 07" value={form.sub} onChange={e => set('sub', e.target.value)} /></Field>
      </Row3>
      <Row3>
        <Field label="CT/MOD"><Input placeholder="Ex: 01" value={form.ct} onChange={e => set('ct', e.target.value)} /></Field>
        <Field label="POS 1ª"><Input placeholder="Ex: 03" value={form.pos1} onChange={e => set('pos1', e.target.value)} /></Field>
        <Field label="POS 2ª"><Input placeholder="Ex: 04" value={form.pos2} onChange={e => set('pos2', e.target.value)} /></Field>
      </Row3>
      <Field label="Enlace Total">
        <Input placeholder="Ex: 21.015KM" value={form.enlace} onChange={e => set('enlace', e.target.value)} />
      </Field>

      <SectionTitle>Medição</SectionTitle>

      <Section>
        <div className={styles.posTitle} style={{ color: 'var(--accent)' }}>POS 1</div>
        <Row2>
          <Field label="Tipo">
            <Select value={form.tipo1} onChange={e => set('tipo1', e.target.value as 'TX' | 'RX')}>
              <option value="TX">TX — Transmissão</option>
              <option value="RX">RX — Recepção</option>
            </Select>
          </Field>
          <Field label="Valor">
            <Input placeholder="Ex: -3.37 ou LOS" value={form.val1} onChange={e => set('val1', e.target.value)} />
          </Field>
        </Row2>
        <Field label="KM Pos 1">
          <Input placeholder="Ex: 8.062" value={form.km1} onChange={e => set('km1', e.target.value)} />
        </Field>
        <label className={styles.checkLabel}>
          <input type="checkbox" checked={form.aten1} onChange={e => set('aten1', e.target.checked)} />
          ATENUAÇÕES NA POS 1
        </label>
        {form.aten1 && (
          <Textarea placeholder="2.312km de 0.40dbm&#10;3.243km de 4.19dbm" value={form.aten1Text}
            onChange={e => set('aten1Text', e.target.value)} />
        )}
      </Section>

      <Section>
        <div className={styles.posTitle} style={{ color: 'var(--yellow)' }}>POS 2</div>
        <Row2>
          <Field label="Tipo">
            <Select value={form.tipo2} onChange={e => set('tipo2', e.target.value as 'TX' | 'RX')}>
              <option value="RX">RX — Recepção</option>
              <option value="TX">TX — Transmissão</option>
            </Select>
          </Field>
          <Field label="Valor">
            <Input placeholder="Ex: LOS ou -11.50" value={form.val2} onChange={e => set('val2', e.target.value)} />
          </Field>
        </Row2>
        <Field label="KM Pos 2">
          <Input placeholder="Ex: 8.062" value={form.km2} onChange={e => set('km2', e.target.value)} />
        </Field>
        <label className={styles.checkLabel}>
          <input type="checkbox" checked={form.aten2} onChange={e => set('aten2', e.target.checked)} />
          ATENUAÇÕES NA POS 2
        </label>
        {form.aten2 && (
          <Textarea placeholder="0.762km de 0.31dbm" value={form.aten2Text}
            onChange={e => set('aten2Text', e.target.value)} />
        )}
      </Section>

      <Field label="Observação">
        <Input placeholder="Opcional" value={form.obs} onChange={e => set('obs', e.target.value)} />
      </Field>

      <button className={styles.btnGerar} onClick={gerar}>⚡ Gerar Pré-Carimbo</button>
      <button className={styles.btnLimpar} onClick={limpar}>✕ Limpar</button>

      {resultado && <Resultado texto={resultado} />}
    </div>
  )
}

export default FormMovel
