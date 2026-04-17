import { useState, useEffect } from 'react'
import Button from '@components/Button'
import { trackNavClick } from '@utils/analytics'
import { images } from '@config'
import {
  NavbarWrap,
  NavbarPill,
  NavbarContent,
  NavbarLogo,
  NavbarLogoImg,
  NavLinks,
  NavLink,
  NavbarActions,
  Hamburger,
  HamburgerLine
} from './Navbar.styles'

const navItems = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#reviews', label: 'Review' },
  { href: '#contact', label: 'Contact' }
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)

      // Update active section
      const sections = document.querySelectorAll('section[id]')
      const scrollY = window.scrollY + 100

      sections.forEach((section) => {
        const top = section.offsetTop
        const bottom = top + section.offsetHeight
        if (scrollY >= top && scrollY < bottom) {
          setActiveSection(section.id)
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, href, label) => {
    e.preventDefault()
    trackNavClick(label)
    
    const target = document.querySelector(href)
    if (target) {
      const offset = 80
      const top = target.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
    }

    setMenuOpen(false)
  }

  return (
    <NavbarWrap>
      <NavbarPill $scrolled={scrolled}>
        <NavbarContent>
          <NavbarLogo href="#home">
            <NavbarLogoImg
              src={images.brand.logo}
              alt={images.brand.logoAlt}
            />
          </NavbarLogo>
          <NavLinks $open={menuOpen}>
            {navItems.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  $active={activeSection === item.href.slice(1)}
                  onClick={(e) => handleNavClick(e, item.href, item.label)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </NavLinks>
        </NavbarContent>
        <NavbarActions>
          <Button 
            href="#contact" 
            trackingName="WhatsApp Us"
            trackingSection="Navbar"
          >
            Whatsapp us
          </Button>
        </NavbarActions>
        <Hamburger
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <HamburgerLine $open={menuOpen} />
          <HamburgerLine $open={menuOpen} />
          <HamburgerLine $open={menuOpen} />
        </Hamburger>
      </NavbarPill>
    </NavbarWrap>
  )
}

export default Navbar
