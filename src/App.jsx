import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsStrip from './components/StatsStrip'
import Divider from './components/Divider'
import { HowItWorks, GoDeeper } from './components/FeatureSection'
import ExperienceLayer from './components/ExperienceLayer'
import BuiltForYou from './components/BuiltForYou'
import Privacy from './components/Privacy'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="page-main">
        <Hero />
        <StatsStrip />
        <Divider style={{ marginTop: 0 }} />
        <HowItWorks />
        <Divider />
        <GoDeeper />
        <Divider />
        <ExperienceLayer />
        <Divider />
        <BuiltForYou />
        <Privacy />
        <Testimonials />
        <Divider />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
