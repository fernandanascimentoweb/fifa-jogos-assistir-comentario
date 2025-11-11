import React from 'react'
import './gamecard.css'
import { Link } from 'react-router-dom'
import qatar from '../../assets/Qatar.png'
import equador from '../../assets/Ecuador.png'
import mexico from '../../assets/Mexico.png'
import inglaterra from '../../assets/United Kingdom.png'
import senegal from '../../assets/Senegal.png'
import holanda from '../../assets/Netherlands.png'




  const games = [
    {
      id: 1,
      home: "Qatar",
      away: "Equador",
      homeFlag: qatar,
      awayFlag: equador,
      date: "20/11 - 13:00",
      video: "ozY9m_1U_qE" // ID do vídeo do YouTube
    },
    {
      id: 2,
      home: "Inglaterra",
      away: "México",
      homeFlag: inglaterra,
      awayFlag: mexico,
      date: "21/11 - 10:00",
      video: "YQHsXMglC9A"
    },
    {
      id: 3,
      home: "Senegal",
      away: "Holanda",
      homeFlag: senegal,
      awayFlag: holanda,
      date: "22/11 - 10:00",
      video: "bTqVqk7FSmY"
    }
  
  ]


const GameCard = () => {
  return (
    <section className='proximos container' >
        <h3>PRÓXIMOS JOGOS</h3>
        
        <div className='card-box'>
        {games.map((game) => (
          <Link to={`/assistir/${game.id}`} key={game.id} className='jogo-card neon-card'>
          <div className='text'>
            <img src={game.homeFlag} alt={game.home} />
            <h5>{game.home}</h5>
          </div>
          <p>{game.date}</p>
          <div className='text'>
            <img src={game.awayFlag} alt={game.away} />
            <h5>{game.away}</h5>
          </div>
          </Link>
        ))}
        </div>
        
      </section>
  )
}

export default GameCard