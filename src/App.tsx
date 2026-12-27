import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PromoCards from './components/PromoCards'
import ListingCards from './components/ListingCards'
import NationalParks from './components/NationalParks'
import SignatureStays from './components/SignatureStays'
import PopularDestinations from './components/PopularDestinations'
import StateDirectory from './components/StateDirectory'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <main>
        <Hero />
        <PromoCards />
        <ListingCards />
        <NationalParks />
        <SignatureStays />
        <PopularDestinations />
        <StateDirectory />
      </main>
      <Footer />
    </div>
  )
}

export default App
