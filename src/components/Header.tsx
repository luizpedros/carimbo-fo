import React from 'react'
import styles from './Header.module.css'

const Header: React.FC = () => (
  <header className={styles.header}>
    <div className={styles.logo}>
      CARIMBO <span>FO</span>
    </div>
    <span className={styles.badge}>LP</span>
  </header>
)

export default Header
