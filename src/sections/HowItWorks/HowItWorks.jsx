import useReveal from '@hooks/useReveal'
import { images } from '@config'
import {
  HowItWorksSection,
  HiwInner,
  HiwHeader,
  HiwTitle,
  HiwSubtitle,
  HiwCards,
  HiwCard,
  HiwIconWrap,
  HiwIconImg,
  HiwCardBody,
  HiwCardTitle,
  HiwCardIntro,
  HiwCardList,
  HiwCardListItem
} from './HowItWorks.styles'

const WhatsAppIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"
      fill="#1d65d1"
    />
    <path
      d="M12 0C5.373 0 0 5.373 0 12c0 2.124.555 4.122 1.527 5.854L.057 23.886l6.195-1.624A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.88 0-3.638-.495-5.163-1.359l-.37-.22-3.677.964.983-3.586-.241-.381A10 10 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"
      fill="#1d65d1"
    />
  </svg>
)

const CheckIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
      stroke="#1d65d1"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const steps = [
  {
    icon: <WhatsAppIcon />,
    title: 'Share Your Car Details',
    intro: 'Tell us:',
    items: ['Damage / accident details', 'Car model', 'Location']
  },
  {
    iconImg: images.howItWorks.icons.inspection,
    title: 'Get Free Inspection & Estimate',
    intro: 'We will:',
    items: ['Visit & inspect your car', 'Give a clear cost & timeline']
  },
  {
    iconImg: images.howItWorks.icons.repair,
    title: 'Pickup & Repair Process',
    intro: 'We arrange:',
    items: ['Car pickup (if needed)', 'Complete repair (tinkering + painting)', 'Insurance coordination']
  },
  {
    icon: <CheckIcon />,
    title: 'Quality Check & Completion',
    intro: 'Before delivery, we ensure:',
    items: ['Proper finishing', 'Color matching', 'Clean & polished car']
  }
]

const HowItWorks = () => {
  const { ref, isVisible } = useReveal({ trackSection: 'How It Works' })

  return (
    <HowItWorksSection id="how-it-works" ref={ref}>
      <HiwInner>
        <HiwHeader>
          <HiwTitle>Simple & Hassle-Free Process</HiwTitle>
          <HiwSubtitle>
            "From accident to delivery, we handle everything for you."
          </HiwSubtitle>
        </HiwHeader>

        <HiwCards>
          {steps.map((step, index) => (
            <HiwCard key={step.title} $visible={isVisible} $delay={index * 100}>
              <HiwIconWrap>
                {step.icon ? step.icon : <HiwIconImg src={step.iconImg} alt={step.title} />}
              </HiwIconWrap>
              <HiwCardBody>
                <HiwCardTitle>{step.title}</HiwCardTitle>
                <HiwCardIntro>{step.intro}</HiwCardIntro>
                <HiwCardList>
                  {step.items.map((item) => (
                    <HiwCardListItem key={item}>{item}</HiwCardListItem>
                  ))}
                </HiwCardList>
              </HiwCardBody>
            </HiwCard>
          ))}
        </HiwCards>
      </HiwInner>
    </HowItWorksSection>
  )
}

export default HowItWorks
