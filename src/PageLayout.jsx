import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import Hero from './components/Hero/Hero.jsx'
import Brands from './components/Brands/Brands.jsx'
import WhoWeAre from './components/WhoWeAre/WhoWeAre.jsx'
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs.jsx'
import Stats from './components/Stats/Stats.jsx'
import WhatWeDo from './components/WhatWeDo/WhatWeDo.jsx'
import GoogleAds from './components/GoogleAds/GoogleAds.jsx'
import SEOSection from './components/SEOSection/SEOSection.jsx'
import SocialMedia from './components/SocialMedia/SocialMedia.jsx'
import Strategy from './components/Strategy/Strategy.jsx'
import MarketingStrategies from './components/MarketingStrategies/MarketingStrategies.jsx'
import Testimonials from './components/Testimonials/Testimonials.jsx'
import Newsletter from './components/Newsletter/Newsletter.jsx'

export default function PageLayout({ theme }) {
  const navigate = useNavigate()

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    window.localStorage.setItem('greendy-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    navigate(theme === 'dark' ? '/white' : '/dark')
  }

  return (
    <div id="top" className="min-h-screen flex flex-col overflow-x-hidden bg-brand-bg">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="flex-1">
        <Hero />
        <Brands />
        <section id="who-we-are" className="section-anchor">
          <WhoWeAre />
          <WhyChooseUs />
        </section>
        <Stats />
        <section id="what-we-do" className="section-anchor">
          <WhatWeDo />
          <GoogleAds />
          <SEOSection />
          <SocialMedia />
        </section>
        <Strategy />
        <section id="blog" className="section-anchor">
          <MarketingStrategies />
        </section>
        <section id="reviews" className="section-anchor">
          <Testimonials />
        </section>
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
