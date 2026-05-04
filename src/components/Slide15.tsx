import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { SlideProps, useSlideControls } from '../hooks';
import { SlideContainer } from './SlideContainer';

export function Slide15({ onNext, onPrev }: SlideProps) {
  const [step, setStep] = useState(0);
  useSlideControls(step, 4, setStep, onNext, onPrev);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(s => Math.max(s, 1)), 1000);
    const t2 = setTimeout(() => setStep(s => Math.max(s, 2)), 2000);
    const t3 = setTimeout(() => setStep(s => Math.max(s, 3)), 3000);
    const t4 = setTimeout(() => setStep(s => Math.max(s, 4)), 4000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, []);

  return (
    <SlideContainer bg="bg-white relative overflow-hidden">
      <div className="flex flex-col w-full h-full pt-16 pb-8 px-4 md:px-8 relative z-10 max-w-7xl mx-auto items-center justify-start overflow-hidden">
        
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[clamp(1.8rem,4vw,3rem)] leading-[1.1] font-black uppercase tracking-widest text-blue-600 mb-6 lg:mb-10 drop-shadow-sm text-center shrink-0"
        >
          Para reflexionar
        </motion.h1>

        <div className="w-full flex-1 min-h-0 flex items-center justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 lg:gap-16 w-full max-w-5xl content-center justify-items-center">
            {/* Top Left */}
            <div className="flex justify-start w-full md:mt-0 lg:-mt-8">
              {step >= 1 && (
                <SpeechBubble
                  text="¿En tu investigación, el consentimiento fue real o fue un trámite?"
                  initial={{ x: -20, opacity: 0 }}
                  floatDelay={0}
                  colorClass="bg-blue-50 border-blue-300 text-gray-900 border-2"
                  strokeClass="text-blue-300"
                  fillClass="fill-blue-50"
                  tailRight={false}
                />
              )}
            </div>

            {/* Top Right */}
            <div className="flex justify-end w-full md:mt-8 lg:mt-16">
              {step >= 2 && (
                <SpeechBubble
                  text="¿Qué harías si un participante te pide eliminar lo que ya contó?"
                  initial={{ x: 20, opacity: 0 }}
                  floatDelay={1}
                  tailRight={true}
                  colorClass="bg-green-50 border-green-300 text-gray-900 border-2"
                  strokeClass="text-green-300"
                  fillClass="fill-green-50"
                />
              )}
            </div>

            {/* Bottom Left */}
            <div className="flex justify-start w-full">
              {step >= 3 && (
                <SpeechBubble
                  text="¿Devolviste algo a los que te dieron sus historias?"
                  initial={{ x: -20, opacity: 0 }}
                  floatDelay={2}
                  colorClass="bg-yellow-50 border-yellow-300 text-gray-900 border-2"
                  strokeClass="text-yellow-300"
                  fillClass="fill-yellow-50"
                  tailRight={false}
                />
              )}
            </div>

            {/* Bottom Right */}
            <div className="flex justify-end w-full md:mt-8 lg:mt-24">
              {step >= 4 && (
                <SpeechBubble
                  text="¿Qué sesgos trajiste contigo al campo?"
                  initial={{ x: 20, opacity: 0 }}
                  floatDelay={3}
                  tailRight={true}
                  colorClass="bg-pink-50 border-pink-300 text-gray-900 border-2"
                  strokeClass="text-pink-300"
                  fillClass="fill-pink-50"
                />
              )}
            </div>

          </div>
        </div>
      </div>
    </SlideContainer>
  );
}

function SpeechBubble({ 
  text, 
  initial, 
  floatDelay, 
  tailRight = false,
  colorClass = "bg-white border-gray-300 text-gray-800",
  strokeClass = "text-gray-300",
  fillClass = "fill-white"
}: any) {
  return (
    <motion.div
      initial={initial}
      animate={{ x: 0, y: 0, opacity: 1 }}
      transition={{ duration: 0.8, type: "spring", stiffness: 60 }}
      className="w-full max-w-sm"
    >
      <motion.div
        animate={{ y: [-3, 3, -3] }}
        transition={{ repeat: Infinity, duration: 4, delay: floatDelay, ease: "easeInOut" }}
        className="relative"
      >
        <div className={`shadow-sm transition-all p-4 lg:p-6 rounded-2xl font-bold text-[clamp(1rem,1.5vw,1.3rem)] leading-snug ${colorClass}`}>
          {text}
        </div>
        <svg
          viewBox="0 0 24 24"
          className={`absolute ${strokeClass} w-8 h-8 lg:w-10 lg:h-10 -bottom-[14px] lg:-bottom-[18px] ${tailRight ? 'right-6 lg:right-8 transform scale-x-[-1]' : 'left-6 lg:left-8'} ${fillClass} stroke-current stroke-[2px] drop-shadow-sm`}
        >
          <path d="M 0 0 Q 0 20 20 24 Q 5 20 5 0 Z" strokeWidth={1} />
        </svg>
      </motion.div>
    </motion.div>
  );
}
