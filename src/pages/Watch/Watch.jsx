import React, { useState } from 'react'
import './watch.css'
import { useParams, Link } from 'react-router-dom'
import qatar from '../../assets/Qatar.png'
import equador from '../../assets/Ecuador.png'
import mexico from '../../assets/Mexico.png'
import inglaterra from '../../assets/United Kingdom.png'
import senegal from '../../assets/Senegal.png'
import holanda from '../../assets/Netherlands.png'

const Watch = () => {
  const { id } = useParams();

  // 🟩 Primeiro declaramos os jogos
  const games = [
    {
      id: 1,
      home: "Qatar",
      away: "Equador",
      homeFlag: qatar,
      awayFlag: equador,
      date: "20/11 - 13:00",
      video: "ScMzIvxBSi4"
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
  ];

  // 🟩 Agora podemos buscar o jogo da rota
  const game = games.find((g) => g.id === Number(id)) || games[0];

  // Próximo jogo (ou volta pro primeiro)
  const nextGame = games.find((g) => g.id === Number(id) + 1) || games[0];

  // 🟩 Estados de comentários
  const [comments, setComments] = useState([
    { id: 1, name: "Ronaldo Silva", text: "O pai tá on, dale ney neles. #brasil" },
    { id: 2, name: "Fernanda Santos", text: "Vamos Brasil!!! #brasil" },
  ]);
  const [newComment, setNewComment] = useState("");

  const addComment = () => {
    if (!newComment.trim()) return;
    const comment = {
      id: comments.length + 1,
      name: "Usuário",
      text: newComment,
    };
    setComments([...comments, comment]);
    setNewComment("");
  };

  return (
    <div className='watch'>
      <h2>Ao vivo</h2>

      {/* Lista de jogos */}
      <div className='box'>
        {games.map((game) => (
          <Link to={`/assistir/${game.id}`} key={game.id} className='placar-card'>
            <img src={game.homeFlag} alt={game.home} />
            <p>{game.home} X {game.away}</p>
            <img src={game.awayFlag} alt={game.away} />
          </Link>
        ))}
      </div>

      {/* Vídeo principal */}
      <div className="video-box">
        <iframe
          src={`https://www.youtube.com/embed/${game.video}`}
          title={`${game.home} vs ${game.away}`}
          allowFullScreen
        ></iframe>
      </div>

      {/* Comentários */}
      <div className="comentarios">
        <h3>Comentários</h3>
        {comments.map((c) => (
          <div key={c.id} className="comment">
            <strong>{c.name}</strong>
            <p>{c.text}</p>
          </div>
        ))}

        <div className="add-comment">
          <input
            type="text"
            placeholder="Digite seu comentário..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <button onClick={addComment}>Enviar</button>
        </div>
      </div>

      {/* Próximo jogo */}
      <div className="proximo-jogo">
        <h3>PRÓXIMO JOGO</h3>
        <Link to={`/assistir/${nextGame.id}`} className="jogo-card neon-card">
          <img src={nextGame.homeFlag} alt={nextGame.home} />
          <p>{nextGame.date}</p>
          <img src={nextGame.awayFlag} alt={nextGame.away} />
        </Link>
      </div>
    </div>
  );
};

export default Watch;
