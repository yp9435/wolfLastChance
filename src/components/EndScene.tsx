import { Trophy, XCircle, RotateCcw, MessageCircle } from 'lucide-react';
import { DialogueMessage } from '../types';
import 'nes.css/css/nes.min.css';


interface EndSceneProps {
  result: 'win' | 'lose';
  dialogueHistory: DialogueMessage[];
  onRestart: () => void;
}

export const EndScene = ({ result, dialogueHistory, onRestart }: EndSceneProps) => {
  const isWin = result === 'win';
  const conversationTurns = Math.floor(dialogueHistory.length / 2);

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 ${
      isWin
        ? 'bg-gradient-to-b from-green-100 via-emerald-50 to-green-100'
        : 'bg-gradient-to-b from-red-100 via-rose-50 to-red-100'
    }`}>
      <div className="max-w-2xl w-full">
        <div className={`rounded-3xl shadow-2xl p-8 md:p-12 border-4 ${
          isWin
            ? 'bg-white border-green-400'
            : 'bg-white border-red-400'
        } nes-container`}>
          <div className="text-center">
            <div className="mb-6">
              {isWin ? (
                <Trophy className="w-24 h-24 text-green-600 mx-auto animate-bounce" />
              ) : (
                <XCircle className="w-24 h-24 text-red-600 mx-auto" />
              )}
            </div>

            <div className="text-7xl mb-6">
            </div>

            <h1 className={`text-5xl font-bold mb-4 ${
              isWin ? 'text-green-800' : 'text-red-800'
            }`} style={{ fontFamily: 'Georgia, serif' }}>
              {isWin ? 'You Win!' : 'Time\'s Up!'}
            </h1>

            <div className="text-6xl mb-6 inline-flex items-center justify-center gap-2">
            </div>

            <p className={`text-xl mb-8 ${
              isWin ? 'text-green-700' : 'text-red-700'
            }`} style={{ fontFamily: 'Georgia, serif' }}>
              {isWin
                ? 'The pigs opened the door! Your words convinced them to trust you.'
                : 'The pigs stayed safely inside. They didn\'t trust you enough to open the door.'}
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8 border-2 border-gray-200 nes-container is-rounded">
              <div className="flex items-center justify-center gap-3 mb-4">
                <MessageCircle className="w-6 h-6 text-gray-600" />
                <h3 className="text-xl font-bold text-gray-800">Game Statistics</h3>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold text-gray-900">{conversationTurns}</div>
                  <div className="text-sm text-gray-600">Conversation Turns</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">{dialogueHistory.length}</div>
                  <div className="text-sm text-gray-600">Total Messages</div>
                </div>
              </div>
            </div>

            {dialogueHistory.length > 0 && (
              <div className="mb-8 text-left">
                <h3 className="text-lg font-bold text-gray-800 mb-3">Conversation Summary</h3>
                <div className="bg-gray-50 rounded-xl p-4 max-h-48 overflow-y-auto border-2 border-gray-200 nes-container is-rounded">
                  <div className="space-y-2">
                    {dialogueHistory.map((message, index) => (
                      <div key={index} className="text-sm">
                        <span className="font-bold">
                          {message.speaker === 'wolf' ? 'Wolf: ' : 'Pigs: '}
                        </span>
                        <span className="text-gray-700">{message.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <button
              onClick={onRestart}
              className={`px-8 py-4 rounded-xl font-bold text-xl transition-all flex items-center justify-center gap-3 mx-auto shadow-lg hover:shadow-xl ${
                isWin
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'bg-red-600 text-white hover:bg-red-700'
              } nes-btn`}
            >
              <RotateCcw className="w-6 h-6" />
              Play Again
            </button>

            <div className="mt-6 text-gray-600 text-sm">
              <p className="italic">
                {isWin
                  ? '"Sometimes the right words can change everything."'
                  : '"Trust must be earned, not demanded."'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
