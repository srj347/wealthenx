import { useState, useEffect } from 'react'
import './Header.css'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    // Prevent body scroll when mobile menu is open
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
      <div className="container">
        <div className="header__content">
          <div className="header__logo">
            <a href="/" className="logo">
              <span className="logo__text">WealthenX</span>
            </a>
          </div>

          <nav className={`header__nav ${isMobileMenuOpen ? 'header__nav--open' : ''}`}>
            <ul className="nav__list">
              <li className="nav__item">
                <a href="#pain-points" className="nav__link">About</a>
              </li>
              <li className="nav__item">
                <a href="#features" className="nav__link">Features</a>
              </li>
              <li className="nav__item">
                <a href="#early-access" className="nav__link">Pricing</a>
              </li>
              <li className="nav__item">
                <a href="#social-proof" className="nav__link">Support</a>
              </li>
            </ul>
          </nav>

          <div className="header__actions">
            <a href="#early-access" className="btn btn--primary">Join Waitlist</a>
          </div>

          <button 
            className={`header__mobile-toggle ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            <span className="mobile-toggle__line"></span>
            <span className="mobile-toggle__line"></span>
            <span className="mobile-toggle__line"></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
