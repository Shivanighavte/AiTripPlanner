import { Navbar, Footer } from '../components/common/Navigation'
import Hero from '../components/landing/Hero'
import { Problems, Features, HowItWorks, CallToAction } from '../components/landing/PlanningSections'

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problems />
        <Features />
        <HowItWorks />
        <CallToAction />
      </main>
      <Footer />
    </>
  )
}

