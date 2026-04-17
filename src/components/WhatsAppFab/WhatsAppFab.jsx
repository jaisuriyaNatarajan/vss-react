import { useState } from 'react'
import { Form, Field } from 'react-final-form'
import { trackWhatsAppClick } from '@utils/analytics'
import {
  FabButton,
  Overlay,
  FormContainer,
  FormHeader,
  HeaderIcon,
  HeaderText,
  HeaderTitle,
  HeaderSubtitle,
  CloseButton,
  FormBody,
  FieldGroup,
  Label,
  Input,
  TextArea,
  Select,
  ErrorText,
  SubmitButton,
  InfoText
} from './WhatsAppFab.styles'

const WHATSAPP_NUMBER = '919944308446'

const SERVICE_OPTIONS = [
  { value: '', label: 'Select a service...' },
  { value: 'general-service', label: 'General Service' },
  { value: 'engine-repair', label: 'Engine Repair' },
  { value: 'ac-service', label: 'AC Service & Repair' },
  { value: 'brake-service', label: 'Brake Service' },
  { value: 'battery-service', label: 'Battery Replacement' },
  { value: 'oil-change', label: 'Oil Change' },
  { value: 'tire-service', label: 'Tire Service' },
  { value: 'body-paint', label: 'Body & Paint' },
  { value: 'insurance-claim', label: 'Insurance Claim' },
  { value: 'other', label: 'Other' }
]

const required = value => (value ? undefined : 'This field is required')
const phoneValidation = value => {
  if (!value) return 'Phone number is required'
  const cleaned = value.replace(/\D/g, '')
  if (cleaned.length < 10) return 'Please enter a valid phone number'
  return undefined
}

const WhatsAppFab = () => {
  const [isFormOpen, setIsFormOpen] = useState(false)

  const handleFabClick = () => {
    trackWhatsAppClick('Floating Button - Form Open')
    setIsFormOpen(true)
  }

  const handleClose = () => {
    setIsFormOpen(false)
  }

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose()
    }
  }

  const onSubmit = (values) => {
    trackWhatsAppClick('Floating Button - Form Submit')
    
    const serviceName = SERVICE_OPTIONS.find(opt => opt.value === values.service)?.label || values.service
    
    const message = `
*New Enquiry from VSS Website*
━━━━━━━━━━━━━━━━━
👤 *Name:* ${values.name}
📱 *Phone:* ${values.phone}
🚗 *Vehicle:* ${values.vehicle || 'Not specified'}
🔧 *Service:* ${serviceName}

💬 *Message:*
${values.message || 'No additional message'}
━━━━━━━━━━━━━━━━━
    `.trim()

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`
    
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setIsFormOpen(false)
  }

  return (
    <>
      <FabButton
        onClick={handleFabClick}
        aria-label="Chat on WhatsApp"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.555 4.122 1.527 5.854L.057 23.886l6.195-1.624A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.88 0-3.638-.495-5.163-1.359l-.37-.22-3.677.964.983-3.586-.241-.381A10 10 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
        </svg>
      </FabButton>

      {isFormOpen && (
        <Overlay onClick={handleOverlayClick}>
          <FormContainer>
            <FormHeader>
              <HeaderIcon>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.555 4.122 1.527 5.854L.057 23.886l6.195-1.624A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.88 0-3.638-.495-5.163-1.359l-.37-.22-3.677.964.983-3.586-.241-.381A10 10 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
              </HeaderIcon>
              <HeaderText>
                <HeaderTitle>Chat with VSS</HeaderTitle>
                <HeaderSubtitle>Fill in your details to start a conversation</HeaderSubtitle>
              </HeaderText>
              <CloseButton onClick={handleClose} aria-label="Close form">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </CloseButton>
            </FormHeader>

            <Form
              onSubmit={onSubmit}
              initialValues={{ service: '' }}
              render={({ handleSubmit, submitting, valid }) => (
                <FormBody onSubmit={handleSubmit}>
                  <Field name="name" validate={required}>
                    {({ input, meta }) => (
                      <FieldGroup>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          {...input}
                          id="name"
                          type="text"
                          placeholder="Enter your name"
                          $hasError={meta.touched && meta.error}
                        />
                        {meta.touched && meta.error && <ErrorText>{meta.error}</ErrorText>}
                      </FieldGroup>
                    )}
                  </Field>

                  <Field name="phone" validate={phoneValidation}>
                    {({ input, meta }) => (
                      <FieldGroup>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          {...input}
                          id="phone"
                          type="tel"
                          placeholder="Enter your phone number"
                          $hasError={meta.touched && meta.error}
                        />
                        {meta.touched && meta.error && <ErrorText>{meta.error}</ErrorText>}
                      </FieldGroup>
                    )}
                  </Field>

                  <Field name="vehicle">
                    {({ input }) => (
                      <FieldGroup>
                        <Label htmlFor="vehicle">Vehicle (Make & Model)</Label>
                        <Input
                          {...input}
                          id="vehicle"
                          type="text"
                          placeholder="e.g., Maruti Swift, Hyundai i20"
                        />
                      </FieldGroup>
                    )}
                  </Field>

                  <Field name="service" validate={required}>
                    {({ input, meta }) => (
                      <FieldGroup>
                        <Label htmlFor="service">Service Required *</Label>
                        <Select
                          {...input}
                          id="service"
                          $hasError={meta.touched && meta.error}
                        >
                          {SERVICE_OPTIONS.map(option => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </Select>
                        {meta.touched && meta.error && <ErrorText>{meta.error}</ErrorText>}
                      </FieldGroup>
                    )}
                  </Field>

                  <Field name="message">
                    {({ input }) => (
                      <FieldGroup>
                        <Label htmlFor="message">Additional Details</Label>
                        <TextArea
                          {...input}
                          id="message"
                          placeholder="Describe your issue or requirement..."
                        />
                      </FieldGroup>
                    )}
                  </Field>

                  <SubmitButton type="submit" disabled={submitting}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.555 4.122 1.527 5.854L.057 23.886l6.195-1.624A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.88 0-3.638-.495-5.163-1.359l-.37-.22-3.677.964.983-3.586-.241-.381A10 10 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                    </svg>
                    Send via WhatsApp
                  </SubmitButton>

                  <InfoText>
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm-1-7v2h2v-2h-2zm0-8v6h2V7h-2z"/>
                    </svg>
                    Your details will be sent directly to our WhatsApp for quick response
                  </InfoText>
                </FormBody>
              )}
            />
          </FormContainer>
        </Overlay>
      )}
    </>
  )
}

export default WhatsAppFab
