import ReactGA from 'react-ga4'

// Replace with your actual Google Analytics Measurement ID
const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;


export const initGA = () => {
  ReactGA.initialize(GA_MEASUREMENT_ID, {
    gaOptions: {
      anonymizeIp: true
    }
  })
}

// Track page views
export const trackPageView = (path, title) => {
  ReactGA.send({ 
    hitType: 'pageview', 
    page: path,
    title: title 
  })
}

// Track custom events
export const trackEvent = (category, action, label, value) => {
  ReactGA.event({
    category,
    action,
    label,
    value
  })
}

// Track button clicks
export const trackButtonClick = (buttonName, section) => {
  trackEvent('Button Click', buttonName, section)
}

// Track form submissions
export const trackFormSubmission = (formName) => {
  trackEvent('Form Submission', 'Submit', formName)
}

// Track WhatsApp clicks
export const trackWhatsAppClick = (location) => {
  trackEvent('WhatsApp', 'Click', location)
}

// Track phone calls
export const trackPhoneCall = (location) => {
  trackEvent('Phone Call', 'Click', location)
}

// Track section views
export const trackSectionView = (sectionName) => {
  trackEvent('Section View', 'View', sectionName)
}

// Track scroll depth
export const trackScrollDepth = (percentage) => {
  trackEvent('Scroll Depth', `${percentage}%`, 'Page Scroll')
}

// Track outbound links
export const trackOutboundLink = (url) => {
  trackEvent('Outbound Link', 'Click', url)
}

// Track service card clicks
export const trackServiceClick = (serviceName) => {
  trackEvent('Service Interest', 'Click', serviceName)
}

// Track navigation clicks
export const trackNavClick = (linkName) => {
  trackEvent('Navigation', 'Click', linkName)
}
