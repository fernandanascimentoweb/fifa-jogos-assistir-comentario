import React from 'react'
import './grupos.css'
import qatar from '../../assets/Qatar.png'
import equador from '../../assets/Ecuador.png'
import inglaterra from '../../assets/United Kingdom.png'
import senegal from '../../assets/Senegal.png'
import holanda from '../../assets/Netherlands.png'
import ira from '../../assets/Iran.png'
import usa from '../../assets/USA.png'
import mexico from '../../assets/Mexico.png'
import vales from '../../assets/Wales.png'
import arabia from '../../assets/Saudi Arabia.png'
import polonia from '../../assets/Poland.png'
import argentina from '../../assets/Argentina.png'



    const grupoA = [
        {
            id:1,
            nome : 'Qatar',
            img: qatar,
        },
        {
            id:2,
            nome : 'Equador',
            img: equador,
        },
        {
            id:3,
            nome : 'Senegal',
            img: senegal,
        },
        {
            id: 4,
            nome : 'Holanda',
            img: holanda,
        },

    ];

    const grupoB = [
        {
            id:1,
            nome : 'Inglaterra',
            img: inglaterra,
        },
        {
            id: 2,
            nome : 'Irã',
            img: ira,
        },
        {
            id:3,
            nome : 'Estados Unidos',
            img: usa,
        },
        {
            id:4,
            nome : 'País de Gales',
            img: vales,
        },

    ];

    const grupoC = [
        {
            id:1,
            nome : 'Polonia',
            img: polonia,
        },
        {
            id:2,
            nome : 'Mexico',
            img: mexico,
        },
        {
            id:3,
            nome : 'Arabia Saudita',
            img: arabia,
        },
        {
            id:4,
            nome : 'Argentina',
            img: argentina,
        },

    ]


const Grupos = () => {
  return (
    <section className='grupos container'>
        <h3>GRUPOS</h3>

        <div className='grupos-list'>
            
        <div className='card'>
          <h4>GRUPO A </h4>
          {grupoA.map((a) => (
            <div key={a.id} className='grupo-card'>
                <div className='card-list'>
                    <img src={a.img} alt={a.nome} />
                    <p>{a.nome}</p>
                </div>
          </div>
          ))}
          </div>

          <div className='card'>
          <h4>GRUPO B </h4>
          {grupoB.map((b) => (
            <div key={b.id} className='grupo-card'>
                
                <div className='card-list'>
                    <img src={b.img} alt={b.nome} />
                    <p>{b.nome}</p>
                </div>
          </div>
          ))}
          </div>

          <div className='card'>
          <h4>GRUPO C </h4>
          {grupoC.map((c) => (
            <div key={c.id} className='grupo-card'>
                
                <div className='card-list'>
                    <img src={c.img} alt={c.nome} />
                    <p>{c.nome}</p>
                </div>
          </div>
          ))}
          </div>

        </div>

        <div className='icons'>
          <i class="fa-solid fa-arrow-left"></i>
          <i class="fa-solid fa-arrow-right"></i>
        </div>
      </section>
  )
}

export default Grupos