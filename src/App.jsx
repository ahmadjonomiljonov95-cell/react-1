import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import MasterClassAbout from './components/MasterClassAbout'
import SkillsSection from './components/SkillsSection'
import PortfolioFooter from './components/PortfolioAndFooter'

const App = () => {
  return (
    <div>
      <Header/>
      <Hero/>
      <MasterClassAbout />
      <SkillsSection />
      <PortfolioFooter />
    </div>
  )
}

export default App