import { useRef, useState } from 'react'
import { Navbar, Footer } from '../components/common/Navigation'
import Hero from '../components/landing/Hero'
import { Problems, Features, HowItWorks, CallToAction } from '../components/landing/PlanningSections'

export default function LandingPage() {
  const dialog = useRef(null)
  const [feature, setFeature] = useState('')

  function showPreview(name) {
    setFeature(name)
    dialog.current.showModal()
  }

  const startPlanning = () => showPreview('Trip planning')

  return (
    <>
      <Navbar onLogin={() => showPreview('Login')} onStart={startPlanning} />
      <main>
        <Hero onStart={startPlanning} />
        <Problems />
        <Features />
        <HowItWorks />
        <CallToAction onStart={startPlanning} />
      </main>
      <Footer />
      <dialog ref={dialog} aria-labelledby="preview-title"
        className="m-auto w-[90%] max-w-md rounded-2xl p-8 text-navy backdrop:bg-navy/70">
        <p className="kicker">Coming soon</p>
        <h2 id="preview-title">{feature}</h2>
        <p className="my-5 text-slate-600">{feature} isn’t available in this preview. You can explore the planned features and see how trip planning will work.</p>
        <form method="dialog"><button className="action">Close</button></form>
      </dialog>
    </>
  )
}
