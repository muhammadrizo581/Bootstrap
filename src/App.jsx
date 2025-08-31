import React from 'react'
import Header from './components/Layouts/Header/Header'
import Hero from './components/Hero/Hero'
import Home from './components/Home/Home'
import Footer from './components/Layouts/Footer/Footer'
import AboutUs from './components/About-us/AboutUs'
import Pricing from './components/Pricing/Pricing'
import Work from './components/Work/Work'
import Blog from './components/Blog/Blog'



const App = () => {
  return (
    <>
      <Header />
      {/* <Hero />
      <Home /> */}
      {/* <AboutUs /> */}
      {/* <Pricing /> */}
      {/* <Work /> */}
      <Blog />
      <Footer />
    </>
  )
}

export default App