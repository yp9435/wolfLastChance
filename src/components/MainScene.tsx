import { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Send, Clock } from 'lucide-react';
import { DialogueMessage } from '../types';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { getAIResponse } from '../services/geminiService';
import 'nes.css/css/nes.min.css';
import Pic5 from '../assets/5.png';

interface MainSceneProps {
  onGameEnd: (result: 'win' | 'lose', dialogueHistory: DialogueMessage[]) => void;
}

const GAME_DURATION = 120;


export const MainScene = ({ onGameEnd }: MainSceneProps) => {
  const [dialogueHistory, setDialogueHistory] = useState<DialogueMessage[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [showSubmit, setShowSubmit] = useState(false);

  const dialogueEndRef = useRef<HTMLDivElement>(null);

  const {
    transcript,
    isListening,
    startListening,
    stopListening,
    resetTranscript,
    isSupported,
    error: speechError
  } = useSpeechRecognition();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          onGameEnd('lose', dialogueHistory);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [dialogueHistory, onGameEnd]);

  useEffect(() => {
    if (transcript && !isListening) {
      setCurrentInput(transcript);
      setShowSubmit(true);
    }
  }, [transcript, isListening]);

  useEffect(() => {
    dialogueEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [dialogueHistory, currentInput]);

  const handleMicToggle = () => {
    if (isListening) {
      stopListening();
    } else {
      resetTranscript();
      setCurrentInput('');
      setShowSubmit(false);
      startListening();
    }
  };

  const handleSubmit = async () => {
    if (!currentInput.trim() || isProcessing) return;

    const userMessage: DialogueMessage = {
      speaker: 'wolf',
      text: currentInput.trim(),
      timestamp: Date.now()
    };

    setDialogueHistory(prev => [...prev, userMessage]);
    setCurrentInput('');
    setShowSubmit(false);
    resetTranscript();
    setIsProcessing(true);

    try {
      const { response, shouldOpenDoor } = await getAIResponse(
        userMessage.text,
        [...dialogueHistory, userMessage]
      );

      const pigsMessage: DialogueMessage = {
        speaker: 'pigs',
        text: response,
        timestamp: Date.now()
      };

      setDialogueHistory(prev => [...prev, pigsMessage]);

      if (shouldOpenDoor) {
        setTimeout(() => {
          onGameEnd('win', [...dialogueHistory, userMessage, pigsMessage]);
        }, 1500);
      }
    } catch (error) {
      console.error('Error getting AI response:', error);
      const fallbackMessage: DialogueMessage = {
        speaker: 'pigs',
        text: "Not by the hair of our chinny chin chin!",
        timestamp: Date.now()
      };
      setDialogueHistory(prev => [...prev, fallbackMessage]);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleManualInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCurrentInput(e.target.value);
    setShowSubmit(e.target.value.trim().length > 0);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timePercentage = (timeLeft / GAME_DURATION) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-700 via-slate-600 to-slate-700 flex flex-col">
      <div className="bg-slate-800 border-b-4 border-amber-600 p-4 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-amber-400">
              The Final Confrontation
            </h2>
            <div className="flex items-center gap-2 text-white">
              <Clock className="w-5 h-5" />
              <span className="text-xl font-mono font-bold">
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </span>
            </div>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full transition-all duration-1000 ${timePercentage > 50 ? 'bg-green-500' : timePercentage > 25 ? 'bg-yellow-500' : 'bg-red-500'}`}
              style={{ width: `${timePercentage}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          <div className="bg-amber-900 rounded-t-3xl p-6 border-4 border-amber-700">
            <div className="flex justify-center mb-4">
              <img src={Pic5} alt="icon" className="w-[500px]" />
            </div>
            <p className="text-center text-amber-200 text-lg font-semibold">
              The Three Pigs Inside the Brick House
            </p>
          </div>

          <div className="bg-white rounded-b-3xl shadow-2xl border-4 border-t-0 border-amber-700 overflow-hidden">
            <div className="bg-amber-50 p-6 max-h-64 overflow-y-auto border-b-2 border-amber-200">
              {dialogueHistory.length === 0 ? (
                <div className="text-center text-gray-500 italic py-8">
                  <p className="text-xl mb-2">
                    You stand at the door...
                  </p>
                  <p>What will you say to convince the pigs to let you in?</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {dialogueHistory.map((message, index) => (
                    <div
                      key={index}
                      className={`flex ${message.speaker === 'wolf' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-md px-4 py-3 rounded-2xl ${
                          message.speaker === 'wolf'
                            ? 'bg-slate-700 text-white'
                            : 'bg-pink-100 text-gray-900 border-2 border-pink-300'
                        }`}
                      >
                        <div className="font-bold text-sm mb-1">
                          {message.speaker === 'wolf' ? 'Wolf' : 'Three Pigs'}
                        </div>
                        <p>{message.text}</p>
                      </div>
                    </div>
                  ))}
                  {isProcessing && (
                    <div className="flex justify-start">
                      <div className="max-w-md px-4 py-3 rounded-2xl bg-pink-100 border-2 border-pink-300">
                        <div className="font-bold text-sm mb-1">
                          Three Pigs
                        </div>
                        <p className="italic text-gray-600">Thinking...</p>
                      </div>
                    </div>
                  )}
                  <div ref={dialogueEndRef} />
                </div>
              )}
            </div>

            <div className="p-6 bg-white">
              {currentInput && (
                <div className="mb-4 p-3 bg-slate-100 rounded-lg border-2 border-slate-300">
                  <p className="text-sm text-gray-600 mb-1">Your message:</p>
                  <p className="text-gray-900">{currentInput}</p>
                </div>
              )}

              {!isSupported && (
                <div className="mb-4 p-3 bg-yellow-100 border-2 border-yellow-400 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    Speech recognition not supported. Use the text box below to type your message.
                  </p>
                </div>
              )}

              {speechError && (
                <div className="mb-4 p-3 bg-red-100 border-2 border-red-400 rounded-lg">
                  <p className="text-sm text-red-800">Speech error: {speechError}</p>
                </div>
              )}

              <div className="flex gap-3">
                {isSupported && (
                  <button
                    onClick={handleMicToggle}
                    disabled={isProcessing}
                    className={`flex-1 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${
                      isListening
                        ? 'bg-red-600 text-white hover:bg-red-700 animate-pulse'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                    {isListening ? 'Stop Recording' : 'Speak'}
                  </button>
                )}

                {showSubmit && (
                  <button
                    onClick={handleSubmit}
                    disabled={isProcessing || !currentInput.trim()}
                    className="flex-1 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 bg-green-600 text-white hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-6 h-6" />
                    Send Message
                  </button>
                )}
              </div>

              {!isSupported && (
                <div className="mt-4">
                  <textarea
                    value={currentInput}
                    onChange={handleManualInput}
                    placeholder="Type your message to the pigs..."
                    className="w-full p-3 border-2 border-gray-300 rounded-lg resize-none focus:border-blue-500 focus:outline-none"
                    rows={3}
                  />
                  <button
                    onClick={handleSubmit}
                    disabled={isProcessing || !currentInput.trim()}
                    className="mt-2 w-full py-3 rounded-lg font-bold text-lg transition-all flex items-center justify-center gap-2 bg-green-600 text-white hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
