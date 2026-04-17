import { useState, useEffect, useRef } from 'react'
import { useInView } from 'react-intersection-observer'
import { trackSectionView } from '@utils/analytics'
import {
  StatsBar,
  StatsGrid,
  StatItem,
  StatNumber,
  StatPlus,
  StatLabel,
  StatDivider
} from './Stats.styles'

const stats = [
  { target: 2000, suffix: '+', label: 'Cars Repaired' },
  { target: 98, suffix: '%', label: 'Customer Satisfaction' },
  { target: 7, suffix: ' Days', label: 'Avg. Turnaround' },
  { target: 10, suffix: '+ Yrs', label: 'Experience' }
]

const AnimatedNumber = ({ target, inView }) => {
  const [count, setCount] = useState(0)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (inView && !hasAnimated.current) {
      hasAnimated.current = true
      const duration = 1800
      const step = target / (duration / 16)
      let current = 0

      const timer = setInterval(() => {
        current = Math.min(current + step, target)
        setCount(Math.floor(current))
        if (current >= target) clearInterval(timer)
      }, 16)

      return () => clearInterval(timer)
    }
  }, [inView, target])

  return <>{count.toLocaleString()}</>
}

const Stats = () => {
  const hasTracked = useRef(false)
  const { ref, inView } = useInView({ threshold: 0.4 })

  useEffect(() => {
    if (inView && !hasTracked.current) {
      trackSectionView('Stats')
      hasTracked.current = true
    }
  }, [inView])

  return (
    <StatsBar ref={ref}>
      <StatsGrid>
        {stats.map((stat, index) => (
          <>
            <StatItem key={stat.label}>
              <StatNumber>
                <AnimatedNumber target={stat.target} inView={inView} />
              </StatNumber>
              <StatPlus>{stat.suffix}</StatPlus>
              <StatLabel>{stat.label}</StatLabel>
            </StatItem>
            {index < stats.length - 1 && <StatDivider key={`divider-${index}`} />}
          </>
        ))}
      </StatsGrid>
    </StatsBar>
  )
}

export default Stats
