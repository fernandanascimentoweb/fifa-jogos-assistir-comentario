import React from 'react'
import './hero.css'
import hero_logo from '../../assets/Vector.png'



const Hero = () => {
  return (
    <section className='hero'>
        <div className='hero-image'>
            <img src={hero_logo} alt="" />
        </div>
    </section>
  )
}

export default Hero