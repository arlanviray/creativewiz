import { useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { currentTypeMode, setTypeMode, type TypeMode } from "../helpers/Utils"

const nav = [
  { to: "/", label: "Home", end: true },
  { to: "/work", label: "Work", end: false },
  { to: "/contact", label: "Contact", end: false },
]

function Header() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [mode, setMode] = useState<TypeMode>(currentTypeMode)

  // close the mobile menu after navigating
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false)
  }, [location.pathname])

  const toggleMode = () => {
    const next = mode === "dark" ? "light" : "dark"
    setTypeMode(next)
    setMode(next)
  }

  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="brand" to="/">
          <i aria-hidden="true" />
          <b>Arlan Viray</b>
          <span>creativewiz</span>
        </Link>

        <nav
          id="main-nav"
          className={"main-nav" + (menuOpen ? " open" : "")}
          aria-label="Main"
        >
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="icon-btn"
          onClick={toggleMode}
          aria-label={
            mode === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          title={mode === "dark" ? "Light mode" : "Dark mode"}
        >
          {mode === "dark" ? (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          )}
        </button>

        <button
          type="button"
          className="icon-btn menu-btn"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label="Menu"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>
    </header>
  )
}

export default Header
