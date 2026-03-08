import AboutUs from "./AboutUs"
import AppSection from "./AppSection"
import CategoryShowcase from "./CategoryShowcase"
import Hero from "./Hero"
import HomeCategory from "./HomeCategory"
import MapHero from "./MapHero"
import Register from "./Register"
import Sponsor from "./Sponsor"

const Home = () => {
  return (
    <div>
      <Hero />
      <HomeCategory />
      <CategoryShowcase />
      <Register />
      <MapHero />
      <AboutUs />
      <AppSection />
      <Sponsor />
    </div>
  )
}

export default Home