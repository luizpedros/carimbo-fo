import React from 'react'
import type { TipoRede } from '../types'
import styles from './TabBar.module.css'

interface Props {
  active: TipoRede
  onChange: (t: TipoRede) => void
}

const TABS: { id: TipoRede; icon: string; label: string; sub: string }[] = [
  { id: 'movel', icon: '🗼', label: 'Móvel', sub: 'Site × Site' },
  { id: 'b2b',   icon: '🏢', label: 'B2B',   sub: 'Dedicado' },
  { id: 'colar', icon: '📋', label: 'Colar',  sub: 'Auto-leitura' },
]

const TabBar: React.FC<Props> = ({ active, onChange }) => (
  <div className={styles.row}>
    {TABS.map(tab => (
      <button
        key={tab.id}
        className={`${styles.btn} ${active === tab.id ? styles.active : ''}`}
        onClick={() => onChange(tab.id)}
      >
        <span className={styles.icon}>{tab.icon}</span>
        <span className={styles.label}>{tab.label}</span>
        <span className={styles.sub}>{tab.sub}</span>
      </button>
    ))}
  </div>
)

export default TabBar
