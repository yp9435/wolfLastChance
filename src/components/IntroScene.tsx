import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import 'nes.css/css/nes.min.css';
import Pic1 from '../assets/1.png';
import Pic2 from '../assets/2.png';
import Pic3 from '../assets/3.png';
import Pic4 from '../assets/4.png';


interface IntroSceneProps {
  onStart: () => void;
}

interface StorySlide {
  title: string;
  description: string;
  icon: string;
}


const slides: StorySlide[] = [
  {
    title: "Once Upon a Time...",
    description: "There were three little pigs who left home to seek their fortune. Each decided to build a house of their own.",
    icon: Pic1
  },
  {
    title: "The First Two Houses",
    description: "The first pig built his house of straw. The second pig built his house of sticks. They built quickly so they could play.",
    icon: Pic2
  },
  {
    title: "The Wolf Arrives",
    description: "Along came a big bad wolf who was very hungry. He huffed and puffed and blew down the straw house! Then he huffed and puffed and blew down the stick house!",
    icon: Pic3
  },
  {
    title: "The Brick House",
    description: "The three pigs ran to the third pig's house, built strong with bricks. The wolf tried to blow it down but couldn't! Now he stands at the door, trying to convince them to let him in...",
    icon: Pic4
  }
];

export const IntroScene = ({ onStart }: IntroSceneProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const handlePrevious = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const slide = slides[currentSlide];

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-100 via-orange-50 to-amber-100 flex items-center justify-center p-4">
      <div className="max-w-3xl w-full">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen className="w-10 h-10 text-amber-700" />
            <h1 className="text-5xl font-bold text-amber-900" style={{ fontFamily: 'Georgia, serif' }}>
              The Wolf's Last Chance
            </h1>
          </div>
          <p className="text-amber-700 text-lg">An Interactive Tale</p>
        </div>

        <div className="nes-container is-rounded with-title bg-white rounded-2xl shadow-2xl p-8 md:p-12 border-4 border-amber-200">
          <p className="title text-amber-900">Story</p>

          <div className="text-center mb-8">
            <div className="mb-6">
              <img src={slide.icon} alt="scene"/>
            </div>
            <h2 className="text-3xl font-bold text-amber-900 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              {slide.title}
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed" style={{ fontFamily: 'Georgia, serif' }}>
              {slide.description}
            </p>
          </div>

          <div className="flex items-center justify-between mt-8">
            <button
              onClick={handlePrevious}
              disabled={currentSlide === 0}
              className={`nes-btn ${currentSlide === 0 ? 'is-disabled' : 'is-primary'}`}
            >
              Previous
            </button>

            <div className="flex gap-2">
              {slides.map((_, index) => (
                <div
                  key={index}
                  className={`transition-all rounded-full ${index === currentSlide ? 'is-dark' : ''}`}
                  style={{
                    width: index === currentSlide ? 32 : 12,
                    height: 12,
                    background: index === currentSlide ? '#F59E0B' : '#FDE68A',
                    borderRadius: 999
                  }}
                />
              ))}
            </div>

            {currentSlide < slides.length - 1 ? (
              <button
                onClick={handleNext}
                className="nes-btn is-success"
              >
                Next
              </button>
            ) : (
              <button
                onClick={onStart}
                className="nes-btn is-warning"
              >
                Start Game
              </button>
            )}
          </div>
        </div>

        <div className="text-center mt-6 text-amber-800 text-sm">
          <p>
            You are the Wolf. You have 2 minutes to convince the pigs to open the door.
          </p>
        </div>
      </div>
    </div>
  );
};
