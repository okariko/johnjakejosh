import { useState, useEffect } from 'react';
import axios from 'axios';

const ShowCharacter = () => {
  const [characters, setCharas] = useState([]);

  useEffect(() => {
    const grabCharc = async () => {
      try {
        const response = await axios.get('https://rickandmortyapi.com/api/character');
        setCharas(response.data.results);
        console.log(response.data.results);
      } catch (error) {
        console.error('no se ha podiod encontrar el info');
      }
    };

grabCharc();
  }, []);

return (
  <div>
    {characters.map((character) => (
      <div key={character.id}>
        <h1>{character.name}</h1>
        <p>{character.status}</p>
        <p>{character.species}</p>
        <p>{character.gender}</p>
        <hr/>
        <h2>Origin:</h2>
        <p>{character.origin.name}</p>
        <a href={character.origin.url}>Link</a>
        <hr/>
        <h2>Location:</h2>
        <p>{character.location.name}</p>
        <a href={character.location.url}>Link</a>
        <hr/>
        <img src={character.image} alt={character.name}/>
        <hr/>
        <h2>Episodes:</h2>
        <ul>
          <li><a href={character.episode[0]}>First appearance</a></li>
          <li><a href={character.episode[1]}>Latest appearance</a></li>

        </ul>
        <hr/>
        <a href={character.url}>Direct to API</a>
        <p>Created at: {character.created}</p>
      </div>
    ))}
  </div>
);

}

export default ShowCharacter; 