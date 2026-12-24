'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from './page.module.css'

const links = [
  { href: '/diagnostic-ia', label: 'Diagnostic IA' },
  { href: '/applications-bts-ndrc', label: 'Applications BTS NDRC' },
  { href: '/espace-formateur-ndrc', label: 'Espace Formateur' },
  { href: '/#about', label: 'À propos' },
  { href: '/#projects', label: 'Projets' },
  { href: 'https://blog.jacquesgiraudeau.com', label: 'Blog', external: true },
  { href: '/#contact', label: 'Contact' },
]

export default function PortfolioNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <nav className={styles.nav} aria-label="Navigation principale">
      <div className={styles.navContainer}>
        <Link href="/" className={styles.navLogo} onClick={closeMenu}>
          <Image src="/images/logo.png" alt="Jacques Giraudeau" width={120} height={66} className={styles.logoImage} />
        </Link>

        <button type="button" className={styles.mobileMenuBtn} onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Menu" aria-expanded={isMenuOpen} aria-controls="navigation-principale">
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        <div id="navigation-principale" className={`${styles.navLinks} ${isMenuOpen ? styles.navActive : ''}`}>
          {links.map(({ href, label, external }) => (
            <Link key={href} href={href} className={styles.navLink} onClick={closeMenu} aria-current={pathname === href ? 'page' : undefined} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
              {label}
            </Link>
          ))}
        </div>

        <a href="mailto:jacques.giraudeau@gmail.com" className={`btn btn-primary ${styles.navBtn}`}>
          Me contacter
        </a>
      </div>
    </nav>
  )
}
