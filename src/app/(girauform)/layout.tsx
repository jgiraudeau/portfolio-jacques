import type { ReactNode } from 'react'
import PortfolioNav from '../portfolio-nav'
import styles from './girauform.module.css'

export default function GirauformLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <PortfolioNav />
      <main className={styles.wrap}>{children}</main>
    </div>
  )
}
