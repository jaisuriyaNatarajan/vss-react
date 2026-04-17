import Button from '@components/Button'
import useReveal from '@hooks/useReveal'
import { images } from '@config'
import {
  HeroSection,
  HeroBg,
  HeroBgImg,
  HeroOverlay,
  HeroContent,
  HeroTextGroup,
  HeroHeading,
  GradientText,
  HeroSubGroup,
  HeroSubtitle,
  HeroBadge,
  BadgeIcon,
  BadgeText,
  HeroActions
} from './Hero.styles'

const Hero = () => {
  const { ref, isVisible } = useReveal({ trackSection: 'Hero' })

  return (
    <HeroSection id="home" ref={ref}>
      <HeroBg>
        <HeroBgImg
          src={images.hero.background}
          alt=""
        />
        <HeroOverlay />
      </HeroBg>
      <HeroContent>
        <HeroTextGroup className={isVisible ? 'reveal visible' : 'reveal'}>
          <HeroHeading>
            Accident? Don't Worry. We'll Restore<br />Your Car Like{' '}
            <GradientText>New.</GradientText>
          </HeroHeading>
          <HeroSubGroup>
            <HeroSubtitle>
              Complete Accident Repair – From Pickup to Delivery
            </HeroSubtitle>
            <HeroBadge>
              <BadgeIcon
                src={images.hero.badgeIcon}
                alt="check"
              />
              <BadgeText>Denting • Painting • Insurance Claim Support</BadgeText>
            </HeroBadge>
          </HeroSubGroup>
        </HeroTextGroup>
        <HeroActions>
          <Button
            variant="secondary-white"
            href="https://wa.me/919876543210?text=Hi%20VSS%2C%20here%20are%20my%20car%20photos"
            target="_blank"
            icon={images.hero.whatsappIcon}
            isWhatsApp
            trackingSection="Hero"
          >
            WhatsApp Your Car Photos
          </Button>
          <Button
            href="#contact"
            trackingName="Get Free Inspection"
            trackingSection="Hero"
          >
            Get Free Inspection
          </Button>
        </HeroActions>
      </HeroContent>
    </HeroSection>
  )
}

export default Hero
