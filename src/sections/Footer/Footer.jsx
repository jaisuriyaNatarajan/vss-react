import { trackNavClick } from '@utils/analytics'
import { images } from '@config'
import {
  FooterSection,
  FooterInner,
  FooterTop,
  FooterBrand,
  FooterLogo,
  FooterLogoImg,
  FooterLinks,
  FooterLink,
  FooterDivider,
  FooterBottom,
  FooterLegal,
  FooterLegalLink
} from './Footer.styles'

const footerLinks = [
  { href: '#home', label: 'Overview' },
  { href: '#services', label: 'Services' },
  { href: '#how-it-works', label: 'Process' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' }
]

const Footer = () => {
  const handleNavClick = (e, href, label) => {
    e.preventDefault()
    trackNavClick(`Footer: ${label}`)
    
    const target = document.querySelector(href)
    if (target) {
      const offset = 80
      const top = target.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <FooterSection>
      <FooterInner>
        <FooterTop>
          <FooterBrand>
            <FooterLogo href="#home">
              <FooterLogoImg
                src={images.brand.logo}
                alt={images.brand.logoAlt}
              />
            </FooterLogo>
            <p>
              Complete accident car repair — denting, painting, insurance & free pickup/delivery.
            </p>
          </FooterBrand>
          <FooterLinks>
            {footerLinks.map((link) => (
              <FooterLink
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.label)}
              >
                {link.label}
              </FooterLink>
            ))}
          </FooterLinks>
        </FooterTop>
        <FooterDivider />
        <FooterBottom>
          <p>© 2025 VSS Spray Painting & Tinkering Works. All rights reserved.</p>
          <FooterLegal>
            <FooterLegalLink href="#">Terms</FooterLegalLink>
            <FooterLegalLink href="#">Privacy</FooterLegalLink>
            <FooterLegalLink href="#">Cookies</FooterLegalLink>
          </FooterLegal>
        </FooterBottom>
      </FooterInner>
    </FooterSection>
  )
}

export default Footer
