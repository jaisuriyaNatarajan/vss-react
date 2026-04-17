import { useInView } from 'react-intersection-observer'
import { trackSectionView } from '@utils/analytics'
import { useEffect, useRef } from 'react'

export const useReveal = (options = {}) => {
  const { threshold = 0.12, triggerOnce = true, trackSection = null } = options
  const hasTracked = useRef(false)
  
  const { ref, inView } = useInView({
    threshold,
    triggerOnce
  })

  useEffect(() => {
    if (inView && trackSection && !hasTracked.current) {
      trackSectionView(trackSection)
      hasTracked.current = true
    }
  }, [inView, trackSection])

  return { ref, isVisible: inView }
}

export default useReveal
