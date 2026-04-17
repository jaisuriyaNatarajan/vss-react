import { trackButtonClick, trackWhatsAppClick, trackPhoneCall } from '@utils/analytics'
import {
  PrimaryButton,
  SecondaryWhiteButton,
  OutlineWhiteButton,
  ButtonIcon
} from './Button.styles'

const Button = ({ 
  variant = 'primary', 
  size, 
  fullWidth, 
  icon, 
  children, 
  href, 
  onClick,
  trackingName,
  trackingSection,
  isWhatsApp,
  isPhone,
  ...props 
}) => {
  const handleClick = (e) => {
    // Track the click
    if (isWhatsApp) {
      trackWhatsAppClick(trackingSection || 'unknown')
    } else if (isPhone) {
      trackPhoneCall(trackingSection || 'unknown')
    } else if (trackingName) {
      trackButtonClick(trackingName, trackingSection || 'unknown')
    }
    
    if (onClick) {
      onClick(e)
    }
  }

  const ButtonComponent = {
    primary: PrimaryButton,
    'secondary-white': SecondaryWhiteButton,
    'outline-white': OutlineWhiteButton
  }[variant] || PrimaryButton

  return (
    <ButtonComponent 
      href={href}
      $size={size}
      $fullWidth={fullWidth}
      onClick={handleClick}
      {...props}
    >
      {icon && <ButtonIcon src={icon} alt="" />}
      {children}
    </ButtonComponent>
  )
}

export default Button
