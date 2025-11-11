import React from 'react'
import { Link } from 'react-router-dom'
import Hero from '../../components/Hero/Hero'
import Grupos from '../../components/Grupos/Grupos'
import GameCard from '../../components/GameCard/GameCard'


const Home = () => {
  return (
    <div >      
      <Hero />
      <Grupos />
      <GameCard />
    </div>
  )
}

export default Home