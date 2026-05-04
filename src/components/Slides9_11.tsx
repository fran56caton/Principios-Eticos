import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { SlideProps, useSlideControls } from '../hooks';
import { SlideContainer } from './SlideContainer';
import { Check } from 'lucide-react';

export function Slide9({ onNext, onPrev }: SlideProps) {
  const [step, setStep] = useState(0);
  useSlideControls(step, 4, setStep, onNext, onPrev);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(s => Math.max(s, 1)), 1000);
    const t2 = setTimeout(() => setStep(s => Math.max(s, 2)), 2000);
    const t3 = setTimeout(() => setStep(s => Math.max(s, 3)), 3000);
    const t4 = setTimeout(() => setStep(s => Math.max(s, 4)), 4000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  return (
    <SlideContainer>
      <div className="absolute top-6 md:top-8 left-0 right-0 flex justify-center z-50 pointer-events-none">
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 text-blue-600 px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-black tracking-widest uppercase shadow-sm">
          PRINCIPIO DE JUSTICIA
        </div>
      </div>
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-green-50 to-transparent opacity-100" />
      
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-4xl md:text-[50px] font-black text-black leading-[1.1] mb-8 z-10 text-center tracking-tighter uppercase mt-12"
      >
        ¿Quién se queda con<br /><span className="text-green-600">lo que tú das?</span>
      </motion.h1>

      <div className="relative flex justify-between items-start w-full max-w-5xl z-10 transform scale-90 md:scale-95">
        
        {step >= 1 && (
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="w-1/3 flex flex-col items-center">
            <h2 className="text-lg md:text-xl font-black bg-blue-600 text-white px-6 py-2.5 rounded-full mb-4 shadow-md tracking-widest">INVESTIGADOR</h2>
            <div className="text-center text-gray-500 font-bold text-xs md:text-sm mb-3 uppercase tracking-widest">extrae:</div>
            <ul className="space-y-3 text-center text-black font-bold text-base md:text-lg">
              <li>historias</li>
              <li>vivencias</li>
              <li>datos</li>
            </ul>
          </motion.div>
        )}

        {/* Flechas centrales */}
        <div className="w-1/3 flex flex-col items-center justify-center mt-12 px-4 h-full relative">
          {step >= 2 && (
            <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} className="h-[3px] bg-green-600 relative mb-8 w-full">
              <div className="absolute right-0 -top-[7.5px] border-[8px] border-transparent border-l-green-600" />
            </motion.div>
          )}

          {step >= 4 && (
            <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1 }} className="h-[3px] border-b-[3px] border-dashed border-blue-600 relative w-full flex justify-center">
              <div className="absolute left-0 -top-[7.5px] border-[8px] border-transparent border-r-blue-600" />
              <div className="absolute -bottom-8 text-blue-900 text-sm font-bold whitespace-nowrap bg-white px-3 border border-blue-200 rounded py-1 shadow-sm">
                La deuda que pocos saldan
              </div>
            </motion.div>
          )}
        </div>

        {step >= 3 && (
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="w-1/3 flex flex-col items-center">
            <h2 className="text-lg md:text-xl font-black bg-green-100 text-green-700 px-6 py-2.5 border-2 border-green-300 rounded-full mb-4 tracking-widest shadow-sm">COMUNIDAD</h2>
            <div className="text-center text-gray-500 font-bold text-xs md:text-sm mb-3 uppercase tracking-widest">recibe:</div>
            <div className="text-6xl md:text-[80px] font-black text-gray-300 mt-2 leading-none">?</div>
          </motion.div>
        )}
      </div>
    </SlideContainer>
  );
}

export function Slide10({ onNext, onPrev }: SlideProps) {
  const [step, setStep] = useState(0);
  useSlideControls(step, 4, setStep, onNext, onPrev);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(s => Math.max(s, 1)), 1000);
    const t2 = setTimeout(() => setStep(s => Math.max(s, 2)), 2000);
    const t3 = setTimeout(() => setStep(s => Math.max(s, 3)), 3000);
    const t4 = setTimeout(() => setStep(s => Math.max(s, 4)), 4000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  return (
    <SlideContainer>
      <div className="absolute top-6 md:top-8 left-0 right-0 flex justify-center z-50 pointer-events-none">
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 text-blue-600 px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-black tracking-widest uppercase shadow-sm">
          PRINCIPIO DE INTEGRIDAD CIENTÍFICA
        </div>
      </div>
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-4xl md:text-[50px] font-black text-black leading-[1.1] mb-6 text-center z-10 tracking-tighter uppercase mt-12"
      >
        Lo que viste.<br /><span className="text-green-600">No lo que querías ver.</span>
      </motion.h1>

      <div className="flex flex-col items-center justify-center relative w-full max-w-4xl mb-6 transform scale-80 md:scale-90">
        <svg viewBox="0 0 24 24" className="w-40 h-40 text-green-600 opacity-5 absolute" fill="none" stroke="currentColor" strokeWidth="1">
          <polygon points="12 2 22 12 12 22 2 12 12 2" />
        </svg>

        <div className="z-10 w-full flex flex-col items-center space-y-10">
          {step >= 1 && (
            <div className="w-full flex items-center justify-center space-x-6">
              <span className="w-48 text-right text-black font-bold text-lg uppercase tracking-widest">Lo que dijo</span>
              <motion.div initial={{ width: 0 }} animate={{ width: 350 }} className="h-[4px] bg-gray-400 rounded-full" />
            </div>
          )}
          
          {step >= 2 && (
            <div className="w-full flex items-center justify-center space-x-6">
              <span className="w-48 text-right text-red-600 font-bold text-base uppercase tracking-wide">Lo que se distorsiona</span>
              <motion.div initial={{ width: 0 }} animate={{ width: 350 }} className="h-6 overflow-hidden relative">
                <svg viewBox="0 0 300 20" preserveAspectRatio="none" className="w-full h-full text-red-500" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M0,10 Q25,0 50,10 T100,10 T150,10 T200,10 T250,10 T300,10" />
                </svg>
              </motion.div>
            </div>
          )}
        </div>
      </div>

      {step >= 3 && (
        <div className="flex flex-col space-y-3 mb-10 bg-gray-50 border border-gray-200 px-8 py-6 rounded-xl shadow-sm transform scale-90 md:scale-100">
          <CheckItem text="Transcripción fiel" />
          <CheckItem text="Sin omisiones estratégicas" delay={0.2} />
          <CheckItem text="Sin adornos interpretativos" delay={0.4} />
        </div>
      )}

      {step >= 4 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-xl flex flex-col items-center transform scale-90 md:scale-100 mt-2">
          <div className="flex justify-between w-full text-xs md:text-sm font-bold mb-3 tracking-widest">
            <span className="text-red-500">DISTORSIÓN</span>
            <span className="text-green-600">FIDELIDAD</span>
          </div>
          <div className="relative w-full h-1.5 bg-gray-200 rounded-full">
            <motion.div
              initial={{ left: '0%' }}
              animate={{ left: '100%' }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-green-600 rounded-full shadow-md"
              style={{ transform: 'translate(-50%, -50%)' }}
            />
          </div>
        </motion.div>
      )}
    </SlideContainer>
  );
}

function CheckItem({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="flex items-center space-x-3 text-black text-lg font-bold"
    >
      <div className="bg-green-100 p-1.5 rounded-full text-green-700 shadow-sm border border-green-200">
        <Check size={18} strokeWidth={3} />
      </div>
      <span className="tracking-wide uppercase text-sm md:text-base">{text}</span>
    </motion.div>
  );
}

export function Slide11({ onNext, onPrev }: SlideProps) {
  const [step, setStep] = useState(0);
  useSlideControls(step, 4, setStep, onNext, onPrev);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(s => Math.max(s, 1)), 1000);
    const t2 = setTimeout(() => setStep(s => Math.max(s, 2)), 2000);
    const t3 = setTimeout(() => setStep(s => Math.max(s, 3)), 3000);
    const t4 = setTimeout(() => setStep(s => Math.max(s, 4)), 60000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  return (
    <SlideContainer bg="bg-white relative overflow-hidden">
      <div className="absolute top-6 md:top-8 left-0 right-0 flex justify-center z-50 pointer-events-none">
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 text-blue-600 px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-black tracking-widest uppercase shadow-sm">
          PRINCIPIO DE REFLEXIVIDAD ÉTICA
        </div>
      </div>
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-4xl md:text-[50px] lg:text-[60px] leading-[1.1] font-black uppercase tracking-tighter text-black mb-8 text-center z-10 mt-12"
      >
        Tú también eres<br/><span className="text-green-600">parte del dato.</span>
      </motion.h1>

      {/* Floating Questions Background */}
      {step >= 3 && (
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-25">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, x: [0, "20vw", "-10vw", 0], y: [0, "30vh", "-20vh", 0] }} transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }} className="absolute top-20 left-10 text-3xl md:text-5xl font-black italic text-gray-600 whitespace-nowrap">¿Desde dónde miro?</motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, x: [0, "-20vw", "15vw", 0], y: [0, "-25vh", "20vh", 0] }} transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-32 right-10 text-3xl md:text-5xl font-black italic text-gray-600 whitespace-nowrap">¿Qué traigo conmigo?</motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, x: [0, "15vw", "-25vw", 0], y: [0, "20vh", "-25vh", 0] }} transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }} className="absolute top-1/2 left-1/4 text-3xl md:text-5xl font-black italic text-gray-600 whitespace-nowrap">¿Qué beneficio busco?</motion.div>
        </div>
      )}

      {step >= 1 && (
        <div className="relative flex flex-col items-center justify-center w-[400px] h-[400px] z-10 transform scale-90 md:scale-100">
          <div className="absolute top-0 text-center">
            <div className="text-lg md:text-xl font-black text-green-800 bg-green-100 px-6 py-2 rounded-full border-2 border-green-300 shadow-md tracking-widest uppercase">INVESTIGADOR</div>
          </div>

          {step >= 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute right-0 top-1/3 flex flex-col items-center transform translate-x-12">
              <span className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">observa ↓</span>
              <div className="text-xl md:text-2xl font-black text-white bg-gray-800 px-8 py-2.5 rounded-lg shadow-xl tracking-widest">DATO</div>
              <span className="text-xs font-bold text-gray-500 mt-2 uppercase tracking-widest">↓ contiene</span>
            </motion.div>
          )}

          {step >= 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute bottom-0 text-center">
              <div className="text-lg md:text-xl font-black text-red-700 bg-red-50 px-6 py-2 rounded-full border-2 border-red-300 shadow-md tracking-widest uppercase">SESGOS / POSICIÓN</div>
            </motion.div>
          )}

          {/* Curved Arrow back to investigator */}
          {step >= 2 && (
            <motion.svg initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 w-full h-full pb-6 pr-10 pl-2" viewBox="0 0 100 100" fill="none">
              <path d="M 20 80 C -10 50, 10 20, 35 15" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="4 4" />
              <polygon points="35,15 28,10 27,18" fill="#2563eb" />
            </motion.svg>
          )}
          {step >= 2 && (
             <div className="absolute left-0 top-1/2 transform -translate-x-4 -translate-y-1/2 text-xs text-blue-600 font-bold -rotate-90 uppercase tracking-widest">vuelve al investigador</div>
          )}
        </div>
      )}

      {step >= 4 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="absolute z-20 bg-white/90 px-8 py-6 md:px-12 md:py-8 rounded-2xl backdrop-blur-md border-4 border-blue-600 shadow-2xl"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-blue-600 tracking-tighter uppercase text-center">¿Desde dónde miras tú?</h2>
        </motion.div>
      )}

    </SlideContainer>
  );
}
