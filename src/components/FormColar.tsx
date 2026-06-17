import React, { useState } from 'react'
import type { TipoRede, TipoPonta } from '../types'
import styles from './Form.module.css'
import formStyles from './Field.module.css'

interface Props {
  onPreencherMovel: (dados: Record<string, string>) => void
  onPreencherB2B: (dados: Record<string, string>) => void
  onChangeTipo: (tipo: TipoRede) => void
}

const FormColar: React.FC<Props> = ({ onPreencherMovel, onPreencherB2B, onChangeTipo }) => {
  const [tipoCarimbo, setTipoCarimbo] = useState<'movel' | 'b2b'>('movel')
  const [ponta, setPonta] = useState<TipoPonta>('A')
  const [texto, setTexto] = useState('')

  function extrair(raw: string, patterns: RegExp[]): string {
    for (const p of patterns) {
      const m = raw.match(p)
      if (m?.[1]) return m[1].trim()
    }
    return ''
  }

  const lerEPreencher = () => {
    if (!texto.trim()) { alert('Cole o carimbo primeiro!'); return }
    const raw = texto

    const splitB = raw.search(/PONTA\s*B|LADO\s*CLIENTE|INFORMA[ÇC][ÕO]ES\s*LADO\s*CLIENTE/i)
    const secA = splitB > 0 ? raw.substring(0, splitB) : raw
    const secB = splitB > 0 ? raw.substring(splitB) : raw
    const secAtual = ponta === 'A' ? secA : secB

    function extrairDe(txt: string, patterns: RegExp[]): string {
      return extrair(txt, patterns)
    }

    if (tipoCarimbo === 'b2b') {
      const bd = extrair(raw, [/\bBD\s*[:\-]\s*(\d+)/i, /\bLP\s*[:\-]\s*(\d+)/i, /^(\d{6,8})\s*$/m])
      const cliente = extrair(raw, [/CLIENTE\s*[:\-]\s*([^\n]{3,60})/i])
      const siteA = extrair(raw, [/PONTA\s*A[^:]*?SITE\s+([A-Z0-9]+)/i, /LADO\s*CENTRAL\s*[:\-]\s*([A-Z0-9]+)/i])
      const posicaoLine = extrairDe(secAtual, [/POSI[ÇC][ÃA]O\s*DGO\s*[:\-]\s*([^\n.]+)/i, /FIBRA\s*[:\-]\s*([^\n.]+)/i])
      const fl = extrairDe(secAtual, [/FL\s*[:\-]\s*([A-Z0-9]{1,6})(?:\s*[,])/i]) || (posicaoLine.match(/FL\s*[:\-]?\s*([A-Z0-9]+)/i)||[])[1] || ''
      const bt = extrairDe(secAtual, [/BT\s*[:\-]\s*(\d+(?:[.\-]\d+)?)(?:\s*[,])/i]) || (posicaoLine.match(/BT\s*[:\-]?\s*(\d+(?:[.\-]\d+)?)/i)||[])[1] || ''
      const sub = extrairDe(secAtual, [/SB\s*[.\-]?\s*(\d+)/i, /SUB\s*[:\-]\s*(\d+)/i, /DGO\s*[:\-]?\s*(\d+)/i]) || (posicaoLine.match(/DGO\s*[:\-]?\s*(\d+)/i)||[])[1] || ''
      const pos = extrairDe(secAtual, [/POS\s*[:\-]\s*(\d+(?:-\d+)?)/i, /POS\s+(\d+(?:-\d+)?)/i]) || (posicaoLine.match(/POS\s*[:\-]?\s*(\d+)/i)||[])[1] || ''
      const andar = extrair(raw, [/ANDAR\s*[:\-]\s*([^\n]{2,20})/i])
      const cabo = extrair(raw, [/CABO\s*[:\-]\s*([^\n]{3,20})/i])
      const enlace = extrair(raw, [/ENLACE\s*[:\-]\s*([0-9.,]+\s*[KMkm]*)/i])

      onPreencherB2B({ bd, cliente, siteA, andar, cabo, fl, bt, sub, pos, enlace })
      onChangeTipo('b2b')
    } else {
      const ta = extrair(raw, [/\bTA\s*[:\-]?\s*(\d+)/i, /^(\d{8,10})\s*$/m])
      const rotaMatch = raw.match(/ROTA\s*[:\-]\s*([A-Z0-9_\.]+)\s*[Xx×]\s*([A-Z0-9_\.]+)/i)
      let siteA = rotaMatch?.[1]?.trim() || ''
      let siteB = rotaMatch?.[2]?.trim() || ''
      const siteAtual = ponta === 'A' ? siteA : siteB
      const siteDestino = ponta === 'A' ? siteB : siteA
      const posicaoLine = extrairDe(secAtual, [/POSI[ÇC][ÃA]O\s*DGO\s*[:\-]\s*([^\n.]+)/i]) || ''
      const fl = extrairDe(secAtual, [/FL\s*[:\-]?\s*([A-Z0-9]{1,6})(?:\s*[,])/i]) || (posicaoLine.match(/FL\s*[:\-]?\s*([A-Z0-9]+)/i)||[])[1] || ''
      const bt = extrairDe(secAtual, [/BT\s*[:\-]?\s*(\d+(?:[.\-]\d+)?)(?:\s*[,])/i]) || (posicaoLine.match(/BT\s*[:\-]?\s*(\d+(?:[.\-]\d+)?)/i)||[])[1] || ''
      const sub = extrairDe(secAtual, [/SB\s*[.\-]?\s*(\d+)/i, /SUB\s*[:\-]\s*(\d+)/i, /DGO\s+(\d+)\b/i]) || (posicaoLine.match(/DGO\s*[:\-]?\s*(\d+)/i)||[])[1] || ''
      const posMatch = secAtual.match(/POS\s*[:\-]?\s*(\d+)(?:\s*[-]\s*(\d+))?/i)
      const pos1 = posMatch?.[1] || ''
      const pos2 = posMatch?.[2] || ''
      const cabo = extrair(raw, [/CABO\s*[:\-]\s*([^\n]{3,20})/i])
      const andar = extrairDe(secAtual, [/ANDAR\s*[:\-]\s*([^\n]{2,20})/i])
      const enlace = extrair(raw, [/ENLACE\s*[:\-]\s*([0-9.,]+\s*M)/i])

      onPreencherMovel({
        ta,
        siteA: siteAtual.replace(/_?DF$/i, ''),
        siteB: siteDestino.replace(/_?DF$/i, ''),
        cabo, andar, fl, bt, sub, pos1, pos2, enlace
      })
      onChangeTipo('movel')
    }

    setTexto('')
  }

  return (
    <div className={styles.wrap}>
      <div className={formStyles.sectionTitle}>Tipo do carimbo</div>
      <div className={styles.tipoRow}>
        <button className={`${styles.tipoBtn} ${tipoCarimbo === 'movel' ? styles.active : ''}`}
          onClick={() => setTipoCarimbo('movel')}>
          <span>🗼</span><span>Rede Móvel</span>
        </button>
        <button className={`${styles.tipoBtn} ${tipoCarimbo === 'b2b' ? styles.active : ''}`}
          onClick={() => setTipoCarimbo('b2b')}>
          <span>🏢</span><span>B2B</span>
        </button>
      </div>

      <div className={formStyles.sectionTitle}>Onde você está</div>
      <div className={styles.tipoRow}>
        <button className={`${styles.tipoBtn} ${ponta === 'A' ? styles.active : ''}`}
          onClick={() => setPonta('A')}>
          <span>📍</span><span>Ponta A</span>
          <span className={styles.sub}>{tipoCarimbo === 'b2b' ? 'Site/Central' : 'Site A'}</span>
        </button>
        <button className={`${styles.tipoBtn} ${ponta === 'B' ? styles.active : ''}`}
          onClick={() => setPonta('B')}>
          <span>📍</span><span>Ponta B</span>
          <span className={styles.sub}>{tipoCarimbo === 'b2b' ? 'Cliente' : 'Site B'}</span>
        </button>
      </div>

      <div className={formStyles.sectionTitle}>Cole o carimbo recebido</div>
      <textarea
        className={styles.colarArea}
        placeholder="Cole aqui o carimbo que o supervisor enviou no WhatsApp..."
        value={texto}
        onChange={e => setTexto(e.target.value)}
      />
      <div className={styles.dica}>
        💡 O sistema vai ler e preencher os campos automaticamente. Confira e adicione as medições!
      </div>
      <button className={styles.btnGerar} onClick={lerEPreencher}>🔍 Ler e Preencher Campos</button>
      <button className={styles.btnLimpar} onClick={() => setTexto('')}>✕ Limpar</button>
    </div>
  )
}

export default FormColar
