import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { SlideProps, useSlideControls } from '../hooks';
import { SlideContainer } from './SlideContainer';
import { HeartPulse, Ban } from 'lucide-react';

export function Slide3({ onNext, onPrev }: SlideProps) {
  const [step, setStep] = useState(0);
  useSlideControls(step, 3, setStep, onNext, onPrev);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(s => Math.max(s, 1)), 1000);
    const t2 = setTimeout(() => setStep(s => Math.max(s, 2)), 2000);
    const t3 = setTimeout(() => setStep(s => Math.max(s, 3)), 3000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <SlideContainer>
      <div className="absolute top-8 w-64 flex justify-between space-x-2">
        <div className={`h-1 flex-1 transition-all duration-500 ${step >= 1 ? 'bg-blue-1' : 'bg-gray-800'}`} />
        <div className={`h-1 flex-1 transition-all duration-500 ${step >= 2 ? 'bg-gold' : 'bg-gray-800'}`} />
        <div className={`h-1 flex-1 transition-all duration-500 ${step >= 3 ? 'bg-green-1' : 'bg-gray-800'}`} />
      </div>

      <div className="relative flex flex-col items-center">
        {/* Raíz */}
        <div className="relative z-10 flex items-center justify-center p-6 bg-blue-50 rounded-full mb-8 shadow-xl">
          <motion.div
            animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 border-2 border-blue-600 rounded-full"
          />
          <h2 className="text-black font-black text-3xl md:text-4xl text-center">Ética en investigación</h2>
        </div>

        <div className="flex space-x-12 md:space-x-24 -mt-8">
          {/* Rama 1 */}
          <div className="flex flex-col items-center">
            {step >= 1 && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: 60 }}
                className="w-[3px] bg-blue-600 mb-4"
              />
            )}
            {step >= 1 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 text-center">
                <h3 className="text-blue-600 font-black text-2xl md:text-3xl uppercase mb-6">Reconocimiento</h3>
                <Node text="Autonomía" />
                <Node text="Beneficencia" />
                <Node text="No maleficencia" />
              </motion.div>
            )}
          </div>

          {/* Rama 2 */}
          <div className="flex flex-col items-center mt-12">
            {step >= 2 && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: 60 }}
                className="w-[3px] bg-orange-500 mb-4"
              />
            )}
            {step >= 2 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 text-center">
                <h3 className="text-orange-500 font-black text-2xl md:text-3xl uppercase mb-6">Protección</h3>
                <Node text="Consentimiento" />
                <Node text="Confidencialidad" />
                <Node text="Vulnerables" />
              </motion.div>
            )}
          </div>

          {/* Rama 3 */}
          <div className="flex flex-col items-center">
            {step >= 3 && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: 60 }}
                className="w-[3px] bg-green-600 mb-4"
              />
            )}
            {step >= 3 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 text-center">
                <h3 className="text-green-600 font-black text-2xl md:text-3xl uppercase mb-6">Justicia y rigor</h3>
                <Node text="Justicia" />
                <Node text="Integridad" />
                <Node text="Reflexividad" />
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </SlideContainer>
  );
}

function Node({ text }: { text: string }) {
  return (
    <div className="bg-white border border-gray-200 px-6 py-2 md:py-3 rounded-lg text-lg md:text-xl font-bold text-gray-800 shadow-md">
      {text}
    </div>
  );
}

export function Slide4({ onNext, onPrev }: SlideProps) {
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
    <SlideContainer bg="bg-transparent relative">
      <div className="absolute top-12 left-0 right-0 flex justify-center z-50 pointer-events-none">
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 text-blue-600 px-6 py-2 rounded-full text-sm font-black tracking-widest uppercase shadow-sm">
          PRINCIPIO DE AUTONOMÍA
        </div>
      </div>
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.03]">
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-[80vh] h-[80vh] text-blue-600">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
        </svg>
      </div>
      <div className="z-10 flex flex-col items-center justify-center w-full max-w-6xl px-12">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-[60px] leading-[1.1] font-black uppercase tracking-tighter text-black mb-12 drop-shadow-sm text-center"
        >
          El participante<br/><span className="text-blue-600">no es tuyo.</span>
        </motion.h1>

        {step >= 1 && (
          <div className="flex items-center space-x-2 md:space-x-6 mb-12 transform scale-90">
            <FlowBox title="SUJETO MORAL" />
            {step >= 2 && <Arrow />}
            {step >= 2 && <FlowBox title="DECISIÓN LIBRE" />}
            {step >= 3 && <Arrow />}
            {step >= 3 && <FlowBox title="CONSENTIMIENTO REAL" />}
          </div>
        )}

        {step >= 4 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center space-y-6"
          >
            <div className="text-4xl font-mono text-gray-600 bg-gray-100 px-8 py-4 rounded font-bold border border-gray-200 shadow-inner">
              [ SUJETO ] <span className="text-red-500 font-black mx-4">≠</span> [ OBJETO ]
            </div>
            
            <p className="text-blue-600 text-3xl font-light tracking-wide mt-8">
              <span className="font-bold">Investigar sin autonomía</span> = explotar, no estudiar.
            </p>
          </motion.div>
        )}
      </div>
    </SlideContainer>
  );
}

function FlowBox({ title }: { title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="border-2 border-blue-500 bg-blue-50 px-8 py-4 rounded-xl shadow-md"
    >
      <span className="font-bold text-blue-900 tracking-widest text-lg">{title}</span>
    </motion.div>
  );
}

function Arrow() {
  return (
    <motion.div
      initial={{ width: 0, opacity: 0 }}
      animate={{ width: 60, opacity: 1 }}
      className="h-[3px] bg-blue-500 relative"
    >
      <div className="absolute right-0 -top-[5px] border-[6px] border-transparent border-l-blue-500" />
    </motion.div>
  );
}

export function Slide5({ onNext, onPrev }: SlideProps) {
  const [step, setStep] = useState(0);
  useSlideControls(step, 2, setStep, onNext, onPrev);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(s => Math.max(s, 1)), 1000);
    const t2 = setTimeout(() => setStep(s => Math.max(s, 2)), 2000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <SlideContainer>
      <div className="absolute top-12 left-0 right-0 flex justify-center z-50 pointer-events-none">
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 text-blue-600 px-6 py-2 rounded-full text-sm font-black tracking-widest uppercase shadow-sm">
          PRINCIPIO DE BENEFICENCIA Y NO MALEFICENCIA
        </div>
      </div>
      <div className="flex w-full h-full relative p-12">
        {step >= 1 && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: '100%' }}
            className="absolute left-1/2 top-0 w-[2px] bg-gray-300 z-20"
          />
        )}
        
        {/* Lado izquierdo */}
        <div className="w-1/2 flex flex-col items-center justify-center p-16 relative">
          {step >= 1 && (
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col items-center text-center">
              <HeartPulse className="w-24 h-24 md:w-32 md:h-32 text-green-600 mb-8" strokeWidth={1.5} />
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-black mb-6 uppercase tracking-tight">Investigar para sumar.</h2>
              <div className="flex flex-col items-center w-full">
                <div className="flex items-end justify-center space-x-12 mb-4 h-40 border-b border-gray-300 w-full relative">
                  <motion.div initial={{ height: 0 }} animate={{ height: '120px' }} className="w-20 bg-green-500 border-2 border-green-600 rounded-t-sm flex items-start justify-center pt-2 shadow-lg">
                    <span className="text-sm font-bold text-white transform -rotate-90 mt-10">BENEFICIO</span>
                  </motion.div>
                  <motion.div initial={{ height: 0 }} animate={{ height: '40px' }} className="w-20 bg-red-500 border-2 border-red-600 rounded-t-sm flex items-start justify-center pt-2 shadow-sm">
                    <span className="text-sm font-bold text-white transform -rotate-90 mt-8">RIESGO</span>
                  </motion.div>
                </div>
                <p className="text-green-600 font-bold text-xl md:text-2xl mt-6 italic">El bien debe superar el riesgo.</p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Lado derecho */}
        <div className="w-1/2 flex flex-col items-center justify-center p-16 relative">
          {step >= 2 && (
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col items-center text-center">
              <Ban className="w-24 h-24 md:w-32 md:h-32 text-orange-600 mb-8" strokeWidth={1.5} />
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-black mb-6 uppercase tracking-tight">El daño invisible también duele.</h2>
              <div className="w-full flex flex-col items-center">
                <div className="flex items-center justify-between w-full text-sm md:text-base font-black text-orange-600 tracking-wider mb-4">
                  <span>FÍSICO</span>
                  <span className="text-gray-400">&mdash;</span>
                  <span>EMOCIONAL</span>
                  <span className="text-gray-400">&mdash;</span>
                  <span>SIMBÓLICO</span>
                </div>
                <div className="w-full h-[4px] bg-gradient-to-r from-orange-300 via-orange-500 to-red-600 rounded-full mb-8 shadow-sm" />
                <p className="text-orange-600 font-bold text-xl md:text-2xl italic">No todo daño deja marca visible.</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </SlideContainer>
  );
}
