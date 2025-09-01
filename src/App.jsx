import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import CredibilityStrip from './components/CredibilityStrip/CredibilityStrip'
import PainPoints from './components/PainPoints/PainPoints'
import Solutions from './components/Solutions/Solutions'
import Pricing from './components/Pricing/Pricing'
import EarlyAccess from './components/EarlyAccess/EarlyAccess'
import Support from './components/Support/Support'
import SocialProof from './components/SocialProof/SocialProof'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <div className="App">
      <Header />
              <main>
          <Hero />
          {/* <About /> */}
          {/* <CredibilityStrip /> */}
          <PainPoints />
          <Solutions />
          {/* <Pricing /> */}
          <EarlyAccess />
          {/* <Support /> */}
          <SocialProof />
        </main>
      <Footer />
    </div>
  )
}

export default App
