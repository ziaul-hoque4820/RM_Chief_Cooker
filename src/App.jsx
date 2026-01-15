import React from 'react'
import NavigationBar from './component/NavigationBar'
import HeroSection from './component/HeroSection'
import AboutSection from './component/AboutSection'
import SignatureDishes from './component/SignatureDishes'
import ServicesSection from './component/ServicesSection'
import TestimonialsSection from './component/TestimonialsSection'
import ContactSection from './component/ContactSection'
import Footer from './component/Footer'

function App() {
    return (
        <div>
            <NavigationBar />
            <HeroSection />
            <AboutSection />
            <SignatureDishes />
            <ServicesSection />
            <TestimonialsSection />
            <ContactSection />
            <Footer />
        </div>
    )
}

export default App
