import { useState } from 'react';
import 'semantic-ui-css/semantic.min.css';
import CharacterList from './components/CharacterList';
import CharacterDetail from './components/CharacterDetail';

export default function App() {
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  console.log("Personaje seleccionado:", selectedCharacter);
console.log("Personaje seleccionado:", selectedCharacter);

  return (
    <div style={{ padding: '20px' }}>
      {!selectedCharacter ? (
        <CharacterList setSelectedCharacter={setSelectedCharacter} />
      ) : (
        <CharacterDetail
          character={selectedCharacter}
          setSelectedCharacter={setSelectedCharacter}
        />
      )}
    </div>
  );
}
