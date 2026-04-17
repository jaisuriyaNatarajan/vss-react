import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { trackPageView } from './utils/analytics'
import Navbar from './sections/Navbar'
import Footer from './sections/Footer'
import WhatsAppFab from './components/WhatsAppFab'
import { Home } from './pages'

const App = () => {
  const location = useLocation()

  // Track page views on route change
  useEffect(() => {
    trackPageView(location.pathname, 'VSS Car Care')
  }, [location])

  return (
    <>
      <Navbar />
      <main>
        <Home />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}

export default App
