import { useState } from 'react';
import { IntroScene } from './components/IntroScene';
import { MainScene } from './components/MainScene';
import { EndScene } from './components/EndScene';
import { SceneType, DialogueMessage } from './types';

function App() {
  const [scene, setScene] = useState<SceneType>('intro');
  const [result, setResult] = useState<'win' | 'lose' | null>(null);
  const [finalDialogue, setFinalDialogue] = useState<DialogueMessage[]>([]);

  const handleStartGame = () => {
    setScene('main');
    setResult(null);
    setFinalDialogue([]);
  };

  const handleGameEnd = (gameResult: 'win' | 'lose', dialogueHistory: DialogueMessage[]) => {
    setResult(gameResult);
    setFinalDialogue(dialogueHistory);
    setScene('end');
  };

  const handleRestart = () => {
    setScene('intro');
    setResult(null);
    setFinalDialogue([]);
  };

  return (
    <>
      {scene === 'intro' && <IntroScene onStart={handleStartGame} />}
      {scene === 'main' && <MainScene onGameEnd={handleGameEnd} />}
      {scene === 'end' && result && (
        <EndScene
          result={result}
          dialogueHistory={finalDialogue}
          onRestart={handleRestart}
        />
      )}
    </>
  );
}

export default App;
