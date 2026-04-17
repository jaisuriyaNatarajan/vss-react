import Container from '@components/Container'
import Button from '@components/Button'
import useReveal from '@hooks/useReveal'
import {
  ContactSection,
  ContactHeader,
  ContactTag,
  ContactHeading,
  ContactDesc,
  ContactLayout,
  ContactMap,
  ContactDetails,
  ContactInfoList,
  ContactInfoItem,
  ContactInfoIcon,
  ContactInfoText,
  ContactMapCode,
  ContactCtaBtns
} from './Contact.styles'

const Contact = () => {
  const { ref, isVisible } = useReveal({ trackSection: 'Contact' })

  return (
    <ContactSection id="contact" ref={ref}>
      <Container>
        <ContactHeader $visible={isVisible}>
          <ContactTag>Contact us</ContactTag>
          <ContactHeading>Get in Touch</ContactHeading>
          <ContactDesc>
            We'd love to hear from you. Visit us or reach out anytime.
          </ContactDesc>
        </ContactHeader>

        <ContactLayout>
          <ContactMap $visible={isVisible}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3907.0232608479682!2d78.11464227505552!3d11.692763888517264!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babf18226643ad9%3A0xbf44d71229160518!2svss%20spray%20painting%20and%20tinkering%20works!5e0!3m2!1sen!2sin!4v1776169071310!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: '12px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="VSS Spray Painting & Tinkering Works location"
            />
          </ContactMap>

          <ContactDetails $visible={isVisible}>
            <ContactInfoList>
              <ContactInfoItem>
                <ContactInfoIcon>📍</ContactInfoIcon>
                <ContactInfoText>
                  <h4>Address</h4>
                  <p>RBT Garden, Salem,<br />Tamil Nadu 636302</p>
                  <ContactMapCode>M4V8+4V Salem, Tamil Nadu</ContactMapCode>
                </ContactInfoText>
              </ContactInfoItem>
              <ContactInfoItem>
                <ContactInfoIcon>📞</ContactInfoIcon>
                <ContactInfoText>
                  <h4>Phone</h4>
                  <p><a href="tel:+919944308446">099443 08446</a></p>
                </ContactInfoText>
              </ContactInfoItem>
              <ContactInfoItem>
                <ContactInfoIcon>🕙</ContactInfoIcon>
                <ContactInfoText>
                  <h4>Working Hours</h4>
                  <p>Open · Closes 10 pm</p>
                </ContactInfoText>
              </ContactInfoItem>
              <ContactInfoItem>
                <ContactInfoIcon>💬</ContactInfoIcon>
                <ContactInfoText>
                  <h4>WhatsApp</h4>
                  <p>
                    <a
                      href="https://wa.me/919944308446?text=Hi%20VSS%2C%20I%20need%20car%20repair%20help"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Chat with us
                    </a>
                  </p>
                </ContactInfoText>
              </ContactInfoItem>
            </ContactInfoList>

            <ContactCtaBtns>
              <Button
                size="lg"
                href="https://wa.me/919944308446?text=Hi%20VSS%2C%20I%20need%20a%20free%20inspection"
                target="_blank"
                fullWidth
                isWhatsApp
                trackingSection="Contact"
              >
                WhatsApp Your Car Photos
              </Button>
              <Button
                variant="secondary-white"
                size="lg"
                href="tel:+919944308446"
                fullWidth
                isPhone
                trackingSection="Contact"
              >
                📞 Call Us Now
              </Button>
            </ContactCtaBtns>
          </ContactDetails>
        </ContactLayout>
      </Container>
    </ContactSection>
  )
}

export default Contact
