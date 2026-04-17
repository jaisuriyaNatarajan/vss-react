export const theme = {
  colors: {
    brandBlue: '#1d65d1',
    brandDark: '#0f346b',
    brandLight: '#6fa8ff',
    white: '#ffffff',
    gray50: '#fafafa',
    gray100: '#f2f4f7',
    gray300: '#d5d7da',
    gray600: '#535862',
    gray700: '#414651',
    gray900: '#0a0d12',
    success: '#25d366',
    warning: '#f59e0b',
    lightBlue: '#d1e9ff',
    lightestBlue: '#eff8ff',
    lightBlue2: '#f5faff'
  },
  
  shadows: {
    xs: '0 1px 2px rgba(10,13,18,0.05)',
    md: '0 4px 16px rgba(10,13,18,0.1)',
    lg: '0 12px 40px rgba(10,13,18,0.15)',
    whatsapp: '0 4px 20px rgba(37,211,102,0.5)',
    whatsappHover: '0 6px 28px rgba(37,211,102,0.65)'
  },
  
  radii: {
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    full: '9999px',
    pill: '32px'
  },
  
  fonts: {
    heading: "'Anton', sans-serif",
    body: "'Inter', sans-serif"
  },
  
  fontSizes: {
    xs: '12px',
    sm: '14px',
    base: '16px',
    lg: '18px',
    xl: '20px',
    '2xl': '24px',
    '3xl': '30px',
    '4xl': '38px',
    '5xl': '48px',
    '6xl': '56px'
  },
  
  lineHeights: {
    tight: 1.15,
    snug: 1.2,
    normal: 1.6,
    relaxed: 1.75
  },
  
  breakpoints: {
    sm: '480px',
    md: '768px',
    lg: '1024px',
    xl: '1200px'
  },
  
  transitions: {
    default: 'all 0.3s ease',
    fast: 'all 0.2s ease',
    slow: 'all 0.6s ease'
  },
  
  spacing: {
    container: '1280px',
    containerPadding: '40px',
    containerPaddingMobile: '16px'
  },
  
  gradients: {
    primary: 'linear-gradient(to right, #1d65d1, #0f346b 74.5%)',
    blue: 'linear-gradient(to bottom, #1d65d1 0%, #164c9d 39.42%, #0f346b 100%)',
    text: 'linear-gradient(to right, #1d65d1, #6fa8ff)'
  }
}

// Media query helpers
export const media = {
  sm: `@media (max-width: ${theme.breakpoints.sm})`,
  md: `@media (max-width: ${theme.breakpoints.md})`,
  lg: `@media (max-width: ${theme.breakpoints.lg})`,
  xl: `@media (max-width: ${theme.breakpoints.xl})`
}
