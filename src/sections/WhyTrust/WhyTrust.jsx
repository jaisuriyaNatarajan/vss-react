import useReveal from '@hooks/useReveal'
import { images } from '@config'
import {
  WhyTrustSection,
  WhyTrustLayout,
  WhyTrustContent,
  WhyTrustHeading,
  WhyTrustCard,
  TrustItem,
  TrustIconWrap,
  TrustIconImg,
  TrustItemText,
  TrustItemTitle,
  TrustItemDesc,
  WhyTrustImage
} from './WhyTrust.styles'

const trustItems = [
  {
    icon: images.whyTrust.icons.oneStopSolution,
    title: 'One-stop solution for accident cars'
  },
  {
    icon: images.whyTrust.icons.experiencedNetwork,
    title: 'Experienced repair network'
  },
  {
    icon: images.whyTrust.icons.dedicatedSupport,
    title: 'Dedicated support team',
    desc: 'Get help setting up your stores and workflows from day one.'
  },
  {
    icon: images.whyTrust.icons.transparentPricing,
    title: 'Transparent pricing'
  },
  {
    icon: images.whyTrust.icons.onTimeDelivery,
    title: 'On-time delivery'
  }
]

const WhyTrust = () => {
  const { ref, isVisible } = useReveal({ trackSection: 'Why Trust VSS' })

  return (
    <WhyTrustSection id="why-trust" ref={ref}>
      <WhyTrustLayout>
        <WhyTrustContent $visible={isVisible}>
          <WhyTrustHeading>Why Customers Trust VSS Car Care</WhyTrustHeading>
          <WhyTrustCard>
            {trustItems.map((item) => (
              <TrustItem key={item.title}>
                <TrustIconWrap>
                  <TrustIconImg src={item.icon} alt="" />
                </TrustIconWrap>
                <TrustItemText>
                  <TrustItemTitle>{item.title}</TrustItemTitle>
                  {item.desc && <TrustItemDesc>{item.desc}</TrustItemDesc>}
                </TrustItemText>
              </TrustItem>
            ))}
          </WhyTrustCard>
        </WhyTrustContent>

        <WhyTrustImage $visible={isVisible}>
          <img
            src={images.whyTrust.workshopImage}
            alt="VSS Car Care workshop"
          />
        </WhyTrustImage>
      </WhyTrustLayout>
    </WhyTrustSection>
  )
}

export default WhyTrust
