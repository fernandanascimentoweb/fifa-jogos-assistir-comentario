import React from 'react'
import './footer.css'


const Footer = () => {
  return (
    <footer className='footer'>
      <div className='footer-sections container'>
        <div>
          <h4>Rede Sociais</h4>
          <p>Facebook</p>
          <p>Instagram</p>
          <p>Twitter</p>
          <p>Youtube</p>
        </div>

        <div>
          <h4>Legais</h4>
          <p>Sobre</p>
          <p>Licença</p>
          <p>Contato</p>
          <p>Política de privacidade</p>
        </div>

        <div>
          <h4>Fifa</h4>
          <p>Serviços</p>
          <p>Patrocinadores</p>
        </div>
      </div>

      <div className='footer-bottom container'>
        <p>FIFA+</p>
        <p>Qatar 2022</p>
      </div>
    </footer>
  )
}

export default Footer