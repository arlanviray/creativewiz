import { useEffect, useState, type KeyboardEvent } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
// library
import _ from "lodash"
// assets
import cwizLogoDark from "../assets/cwiz-logo-dark.png"
import cwizLogoLight from "../assets/cwiz-logo-light.png"
import iconDarkMode from "../assets/icon-dark-mode.svg"
import iconLightMode from "../assets/icon-light-mode.svg"
// helpers
import { getTypeMode, setDarkMode, setLightMode } from "../helpers/Utils"

function Header() {
  const location = useLocation()
  const [scrollPos, setScrollPos] = useState("")
  const [typeMode, setTypeMode] = useState(getTypeMode())
  const [typeModeSwitcher, setTypeModeSwitcher] = useState(true)
  const [hamburgerMenu, sethamburgerMenu] = useState("")
  const isLightMode = typeMode === "light"

  // current top-level section, e.g. "work" for /work/advert
  const activeNav = _.split(location.pathname, "/")[1]

  useEffect(() => {
    const currPage = activeNav

    // add class to main
    const mainTag = document.querySelector("main")
    if (mainTag) {
      mainTag.removeAttribute("class")
      mainTag.classList.add(`${_.isEmpty(currPage) ? "home" : currPage}`)
    }
  }, [activeNav]) // triggers when the section changes

  useEffect(() => {
    // on scroll event, show/hide header (one listener, removed on unmount)
    let oldScrollY = window.scrollY
    const onScroll = () => {
      const headerHeight =
        document.querySelector("header")?.getBoundingClientRect().height ?? 0
      if (oldScrollY < window.scrollY && window.scrollY > headerHeight) {
        setScrollPos("hide-down")
      } else {
        setScrollPos("show-up")
      }
      oldScrollY = window.scrollY
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // let keyboard users trigger div "buttons" with Enter or Space
  const onKeyActivate = (handler: () => void) => (event: KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      handler()
    }
  }

  const handleHamburgerMenu = () => {
    if (window.innerWidth >= 640) return

    if (_.isEmpty(hamburgerMenu)) {
      sethamburgerMenu("is-active")
      document.documentElement.classList.add("no-scroll")
    } else {
      sethamburgerMenu("")
      document.documentElement.classList.remove("no-scroll")
    }
  }

  const handleTypeMode = () => {
    if (isLightMode) {
      setDarkMode()
      setTypeMode("dark")
    } else {
      setLightMode()
      setTypeMode("light")
    }

    setTypeModeSwitcher(false)
  }

  return (
    <header className={scrollPos}>
      <div className="content">
        <div className="logo">
          <Link to="/">
            <img
              src={
                isLightMode
                  ? cwizLogoDark
                  : _.isEmpty(typeMode)
                    ? cwizLogoDark
                    : cwizLogoLight
              }
              alt="Creativewiz home"
              width="156"
              height="30"
              className="noresp noselect"
            />
          </Link>
          <div className="logo-circle theme-bg"></div>
        </div>
        <div className="navigation">
          <nav>
            {/* combine with router "Link" for active state on child pages */}
            <NavLink onClick={handleHamburgerMenu} className="btn-nav" to="/">
              Home
            </NavLink>
            <Link
              onClick={handleHamburgerMenu}
              className={"btn-nav" + (activeNav === "work" ? " active" : "")}
              to="work/all"
            >
              Work
            </Link>
            <NavLink
              onClick={handleHamburgerMenu}
              className="btn-nav"
              to="contact"
            >
              Contact
            </NavLink>

            {/* <div className="type-mode" onClick={handleTypeMode}>
              <img src={isLightMode ? iconDarkMode : iconLightMode} width={16} height={16} />
            </div> */}
            <div
              className="type-mode-switcher"
              data-init={typeModeSwitcher}
              onClick={handleTypeMode}
              onKeyDown={onKeyActivate(handleTypeMode)}
              role="switch"
              aria-checked={!isLightMode}
              aria-label="Dark mode"
              tabIndex={0}
            >
              <div className="icon">
                <img src={iconLightMode} alt="" width={16} height={16} />
              </div>
              <div className="icon">
                <img src={iconDarkMode} alt="" width={16} height={16} />
              </div>
            </div>
          </nav>
        </div>
        <div
          className={"hamburger hamburger--squeeze " + hamburgerMenu}
          onClick={handleHamburgerMenu}
          onKeyDown={onKeyActivate(handleHamburgerMenu)}
          role="button"
          aria-label="Menu"
          aria-expanded={!_.isEmpty(hamburgerMenu)}
          tabIndex={0}
        >
          <div className="hamburger-box">
            <div className="hamburger-inner"></div>
          </div>
        </div>
      </div>
      <div className="bottom-outline theme-bg"></div>
    </header>
  )
}

export default Header
