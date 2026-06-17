import React, { useState } from 'react'
import styles from './Resultado.module.css'

interface Props {
  texto: string
}

const Resultado: React.FC<Props> = ({ texto }) => {
  const [copied, setCopied] = useState(false)

  const copiar = async () => {
    await navigator.clipboard.writeText(texto)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <span className={styles.title}>✅ PRÉ-CARIMBO GERADO</span>
        <button className={`${styles.btnCopiar} ${copied ? styles.copied : ''}`} onClick={copiar}>
          {copied ? '✓ Copiado!' : '📋 Copiar'}
        </button>
      </div>
      <pre className={styles.output}>{texto}</pre>
    </div>
  )
}

export default Resultado
