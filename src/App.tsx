import { useState, useEffect, FC } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Mic, MicOff } from 'lucide-react';
import { Slide0, Slide1, Slide2 } from './components/Slides0_2';
import { Slide3, Slide4, Slide5 } from './components/Slides3_5';
import { Slide6, Slide7, Slide8 } from './components/Slides6_8';
import { Slide9, Slide10, Slide11 } from './components/Slides9_11';
import { Slide12, Slide13, Slide14 as Slide17 } from './components/Slides12_14';
import { Slide15 as Slide18 } from './components/Slide15';
import { Slide14New, Slide15New, Slide16New } from './components/Slides14_16';
import { SlideFinal } from './components/SlideFinal';

const slides = [
  Slide0, Slide1, Slide2, Slide3, Slide4, Slide5,
  Slide6, Slide7, Slide8, Slide9, Slide10, Slide11,
  Slide12, Slide13, Slide14New, Slide15New, Slide16New, Slide17, Slide18, SlideFinal
];

export default function App() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [showSources, setShowSources] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const nextSlide = () => {
    if (slideIndex < slides.length - 1) setSlideIndex(i => i + 1);
  };
  
  const prevSlide = () => {
    if (slideIndex > 0) setSlideIndex(i => i - 1);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'f') {
        setShowSources(s => !s);
      }
      if (e.key === 'Escape' && showSources) {
        setShowSources(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [showSources]);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    let recognition: any = null;

    if (isListening) {
      recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = false;
      recognition.lang = 'es-ES'; // Set language to Spanish for the voice commands

      recognition.onresult = (event: any) => {
        const lastResult = event.results[event.results.length - 1];
        if (lastResult.isFinal) {
          const text = lastResult[0].transcript.toLowerCase().trim();
          const words = text.split(/\s+/);
          
          if (words.some(w => ['siguiente', 'avanza', 'avanzar'].includes(w))) {
            window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
          } else if (words.some(w => ['retrocede', 'retroceder', 'anterior'].includes(w))) {
            window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
          }
        }
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
      };

      recognition.onend = () => {
        // Automatically restart if still supposed to be listening
        if (isListening && recognition) {
          try { recognition.start(); } catch(e) {}
        }
      };

      try {
        recognition.start();
      } catch(e) {
        console.error("Error starting speech recognition", e);
      }
    }

    return () => {
      if (recognition) {
        recognition.onend = null;
        recognition.stop();
      }
    };
  }, [isListening]);

  const CurrentSlide = slides[slideIndex] as FC<import('./hooks').SlideProps>;

  return (
    <div className="w-full h-screen bg-white text-black overflow-hidden flex flex-col relative font-sans">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[60vh] h-[60vh] bg-gradient-to-br from-blue-300 to-transparent rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50vh] h-[50vh] bg-gradient-to-tr from-green-300 to-transparent rounded-full blur-[100px]"></div>
      </div>

      {/* Aesthetic Background Texture Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none mix-blend-overlay opacity-30">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </div>

      {/* Top HUD / Navigation */}
      <nav className="absolute top-0 left-0 w-full z-20 px-8 md:px-12 pt-8 flex justify-between items-center pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
          <div className="h-px w-8 md:w-12 bg-blue-600 pointer-events-none"></div>
          <span className="text-[10px] md:text-[13px] tracking-[0.4em] uppercase font-bold text-blue-600 hidden sm:block pointer-events-none">Módulo de Ética Avanzada</span>
        </div>
        <div className="text-[12px] md:text-[14px] font-mono tracking-widest text-black/50">
          <span className="text-black font-bold">{(slideIndex + 1).toString().padStart(2, '0')}</span> / {slides.length}
        </div>
      </nav>

      {/* Vertical Rail Text (Editorial Detail) */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 rotate-180 py-4 px-2 bg-blue-600 text-white text-[10px] md:text-[12px] font-black uppercase tracking-[0.3em] [writing-mode:vertical-rl] z-20 pointer-events-none hidden lg:block">
        Inmersión Académica 2026
      </div>

      {/* Main Content Stage */}
      <div className="flex-grow flex flex-col relative z-10 w-full h-full">
        <AnimatePresence mode="sync">
          <CurrentSlide key={slideIndex} onNext={nextSlide} onPrev={prevSlide} />
        </AnimatePresence>
      </div>

      {/* Global Footer Branding / Mantra */}
      <footer className="absolute bottom-0 left-0 w-full z-20 px-8 md:px-12 pb-8 md:pb-12 flex justify-between items-end pointer-events-none">
        
        <div className="flex items-center gap-4 pointer-events-auto">
           <button 
             onClick={() => setIsListening(!isListening)} 
             className={`p-3 rounded-full flex items-center transition-all ${isListening ? 'bg-red-100 text-red-600 shadow-[0_0_15px_rgba(220,38,38,0.5)]' : 'bg-white border-2 border-gray-200 text-gray-500 hover:bg-gray-50'}`}
             title={isListening ? "Desactivar control de voz" : "Activar control de voz ('avanza', 'retrocede')"}
           >
             {isListening ? <Mic className="w-6 h-6 animate-pulse" /> : <MicOff className="w-6 h-6" />}
           </button>
        </div>

        <div className="flex flex-col items-end pointer-events-auto ml-auto">
          <div className="flex gap-6 md:gap-8 items-center text-black/50 text-[11px] md:text-[14px] uppercase tracking-[0.15em] font-medium">
            <button onClick={prevSlide} className={`flex items-center gap-2 hover:text-black transition-colors ${slideIndex === 0 ? 'opacity-30 cursor-not-allowed' : ''}`}>
               <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="m15 18-6-6 6-6"/></svg>
               Retroceder
            </button>
            <button onClick={nextSlide} className={`text-black flex items-center gap-2 hover:text-blue-600 transition-colors ${slideIndex === slides.length - 1 ? 'opacity-30 cursor-not-allowed' : ''}`}>
               Avanzar
               <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>
        </div>
      </footer>

      {/* Invisible button for touch devices */}
      <div 
        onClick={nextSlide}
        className="absolute bottom-0 right-0 w-32 h-32 z-40 cursor-pointer lg:hidden"
        title="Siguiente (Tocar)"
      />

      {/* Sources Overlay */}
      <AnimatePresence>
        {showSources && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed inset-0 z-50 bg-base-dark/95 backdrop-blur flex flex-col items-center justify-center p-8"
          >
            <div className="max-w-2xl w-full border border-gold/30 bg-black/50 p-12 rounded-xl shadow-2xl">
              <h2 className="text-3xl font-bold text-gold mb-8 text-center uppercase tracking-widest">Fuentes</h2>
              <ul className="space-y-6 text-gray-300 font-light text-lg">
                <li className="flex items-center space-x-4"><div className="w-1.5 h-1.5 bg-green-1 rounded-full" /><span>Belmont Report, 1979</span></li>
                <li className="flex items-center space-x-4"><div className="w-1.5 h-1.5 bg-green-1 rounded-full" /><span>Creswell, 2013</span></li>
                <li className="flex items-center space-x-4"><div className="w-1.5 h-1.5 bg-green-1 rounded-full" /><span>Guba & Lincoln, 1994</span></li>
                <li className="flex items-center space-x-4"><div className="w-1.5 h-1.5 bg-green-1 rounded-full" /><span>Robles-Silva, 2012</span></li>
                <li className="flex items-center space-x-4"><div className="w-1.5 h-1.5 bg-green-1 rounded-full" /><span>González Ávila, 2002</span></li>
                <li className="flex items-center space-x-4"><div className="w-1.5 h-1.5 bg-green-1 rounded-full" /><span>Espinoza Freire, 2019</span></li>
              </ul>
              <div className="mt-12 text-center text-sm text-gray-500 font-light">
                Presiona <kbd className="bg-white/10 px-2 py-1 rounded">F</kbd> o <kbd className="bg-white/10 px-2 py-1 rounded">Esc</kbd> para volver
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
