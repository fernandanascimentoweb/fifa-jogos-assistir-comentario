import React, { useState } from 'react'
import './navbar.css'
import logo from '../../assets/logo-fifa.png'
import { NavLink } from 'react-router-dom';



const Navbar = () => {
  
  const [menuOpen, setMenuOpen] = useState(false);
  
  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleLinkClick = () => {
    setMenuOpen(false)
  }
  
  return (

    <nav>
      <div className={`navbar container ${menuOpen ? 'active' : ''}`}>
        <img src={logo} alt="" />

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li>
            <NavLink to="/" onClick={() => handleLinkClick('Inicio')}>
                Inicio
            </NavLink>
            </li>
          <li>
              <NavLink to="/" onClick={() => handleLinkClick('Grupos')} >
                Grupos
              </NavLink>
            </li>
          <li>
              <NavLink to="/" onClick={() => handleLinkClick('Partidas')} >
                Partidas
              </NavLink>
            </li>
          <li>
              <NavLink to="/assistir/1" className='assistir' onClick={() => handleLinkClick('Assistir')}>
                Assitir
              </NavLink>
            </li>
        </ul>

        <div className='menu-toggle' onClick={toggleMenu}>
          {menuOpen ? (
            <i className="fa-solid fa-xmark"></i>
          ) : (
            <i className="fa-solid fa-bars"></i>
          )}
        </div>

      </div>
    </nav>
  )
}

export default Navbar