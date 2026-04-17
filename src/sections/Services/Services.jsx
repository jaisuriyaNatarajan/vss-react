import useReveal from '@hooks/useReveal'
import { trackServiceClick } from '@utils/analytics'
import { images } from '@config'
import {
  ServicesSection,
  ServicesLayout,
  ServicesTextCol,
  ServicesHeading,
  ServicesSubheading,
  ServicesChecklist,
  CheckItem,
  CheckIcon,
  CheckLabel,
  ServicesFooterText,
  ServicesCardsGrid,
  ServiceCard,
  ServiceCardImg,
  ServiceCardBody,
  ServiceCardTitle,
  ServiceCardList,
  ServiceCardListItem,
  ServiceCardHighlight
} from './Services.styles'

const checklistItems = [
  'Damage inspection',
  'Insurance coordination',
  'Full repair & repaint',
  'Delivery ready car'
]

const serviceCards = [
  {
    title: 'Insurance Claim Support',
    image: images.services.cards.insuranceClaim,
    items: ['Claim filing', 'Survey coordination', 'Fast approval process'],
    highlight: 'No confusion. No delay.'
  },
  {
    title: 'Car Painting',
    image: images.services.cards.carPainting,
    items: ['Full body repaint', 'Scratch & touch-up', 'Color matching']
  },
  {
    title: 'Denting & Tinkering',
    image: images.services.cards.dentingTinkering,
    items: ['Accident dent repair', 'Panel alignment', 'Body correction']
  },
  {
    title: 'Free Pickup & Delivery',
    image: images.services.cards.pickupDelivery,
    items: ['Doorstep pickup', 'On-time delivery', 'Zero extra charges'],
    highlight: 'We come to you.'
  }
]

const Services = () => {
  const { ref, isVisible } = useReveal({ trackSection: 'Services' })

  const handleServiceClick = (serviceName) => {
    trackServiceClick(serviceName)
  }

  return (
    <ServicesSection id="services" ref={ref}>
      <ServicesLayout>
        <ServicesTextCol $visible={isVisible}>
          <ServicesHeading>
            Complete Car Care Solutions Under One Roof
          </ServicesHeading>
          <ServicesSubheading>End-to-End Accident Handling</ServicesSubheading>
          <ServicesChecklist>
            {checklistItems.map((item) => (
              <CheckItem key={item}>
                <CheckIcon>
                  <img
                    src={images.services.checkIcon}
                    alt="check"
                  />
                </CheckIcon>
                <CheckLabel>{item}</CheckLabel>
              </CheckItem>
            ))}
          </ServicesChecklist>
          <ServicesFooterText>We handle everything for you</ServicesFooterText>
        </ServicesTextCol>

        <ServicesCardsGrid>
          {serviceCards.map((card, index) => (
            <ServiceCard
              key={card.title}
              $visible={isVisible}
              $delay={index * 100}
              onClick={() => handleServiceClick(card.title)}
            >
              <ServiceCardImg>
                <img src={card.image} alt={card.title} />
              </ServiceCardImg>
              <ServiceCardBody>
                <ServiceCardTitle>{card.title}</ServiceCardTitle>
                <ServiceCardList>
                  {card.items.map((item) => (
                    <ServiceCardListItem key={item}>{item}</ServiceCardListItem>
                  ))}
                </ServiceCardList>
                {card.highlight && (
                  <ServiceCardHighlight>{card.highlight}</ServiceCardHighlight>
                )}
              </ServiceCardBody>
            </ServiceCard>
          ))}
        </ServicesCardsGrid>
      </ServicesLayout>
    </ServicesSection>
  )
}

export default Services
