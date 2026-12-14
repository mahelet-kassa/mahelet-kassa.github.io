import React, { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const links = [
  { to: '/work', label: 'Work' },
  { to: '/writing', label: 'Writing' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function Chrome({ children }) {
  const location = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <>
      <header className="site-header">
        <div className="site-bar">
          <Link to="/" className="mark">
            Mahelet Kassa
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((value) => !value)}
          >
            Menu
          </button>
          <nav className={open ? 'site-nav open' : 'site-nav'}>
            {links.map((link) => (
              <NavLink key={link.to} to={link.to}>
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="site-bar footer-bar">
          <p>Software engineer · Boston</p>
          <p>
            <a href="mailto:maheletkassa1@gmail.com">maheletkassa1@gmail.com</a>
          </p>
        </div>
      </footer>
    </>
  )
}
