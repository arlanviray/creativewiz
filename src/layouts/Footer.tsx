import { Link } from "react-router-dom"
import { links } from "../helpers/links"

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span>© {new Date().getFullYear()} Arlan Viray · Creativewiz</span>
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={links.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={links.cvSoftware} target="_blank" rel="noopener noreferrer">
          CV
        </a>
        <Link to="/contact">Contact</Link>
      </div>
    </footer>
  )
}

export default Footer
