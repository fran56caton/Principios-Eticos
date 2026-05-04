import { useState, useEffect, MouseEvent } from 'react';
import { motion } from 'motion/react';
import { SlideProps, useSlideControls } from '../hooks';
import { SlideContainer } from './SlideContainer';
import { Lock, LockOpen } from 'lucide-react';

export function Slide6({ onNext, onPrev }: SlideProps) {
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
    <SlideContainer bg="bg-transparent relative overflow-hidden">
      <div className="absolute top-12 left-0 right-0 flex justify-center z-50 pointer-events-none">
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 text-blue-600 px-6 py-2 rounded-full text-sm font-black tracking-widest uppercase shadow-sm">
          PRINCIPIO DE CONSENTIMIENTO INFORMADO
        </div>
      </div>
      {/* Fondo borroso simulando firma */}
      <div className="absolute inset-0 z-0 opacity-10 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-[120vw] h-[120vh] filter blur-xl text-blue-300 transform -rotate-12">
          <path fill="none" stroke="currentColor" strokeWidth="0.5" d="M10,50 Q30,10 50,50 T90,50" />
          <path fill="none" stroke="currentColor" strokeWidth="0.2" d="M20,60 Q40,90 60,40" />
        </svg>
      </div>

      <div className="z-10 flex flex-col items-center max-w-5xl w-full pt-16 mt-8">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-[60px] leading-[1.1] font-black uppercase tracking-tighter text-black mb-12 drop-shadow-sm text-center"
        >
          No es una firma.<br/><span className="text-blue-600">Es un proceso.</span>
        </motion.h1>

        {step >= 1 && (
          <div className="relative mb-24 flex justify-center w-full transform scale-90">
            <div className="flex items-center space-x-8 z-20">
              <PhaseNode text="LIBRE" />
              <Arrow />
              <PhaseNode text="VOLUNTARIO" />
              <Arrow />
              <PhaseNode text="INFORMADO" />
            </div>
            {step >= 2 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute -bottom-16 w-3/4 left-1/8 flex flex-col items-center z-10"
              >
                <div className="w-full h-[2px] border-b-2 border-dashed border-gray-400 relative">
                  <div className="absolute -left-2 -top-1 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-r-[8px] border-r-gray-400" />
                  <div className="absolute left-0 top-0 h-4 border-l-2 border-dashed border-gray-400 w-full rounded-b-xl" style={{ borderTop: "none" }}></div>
                </div>
                <span className="text-gray-600 mb-2 mt-4 text-base md:text-lg font-bold">Puede revocarse en cualquier momento</span>
              </motion.div>
            )}
          </div>
        )}

        {step >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="w-full max-w-2xl flex flex-col items-center relative mt-16"
          >
            {/* Superficie del agua */}
            <div className="w-full h-[2px] bg-blue-300 mb-0 opacity-100 relative">
              {step >= 4 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-8 py-3 shadow-lg font-black text-xl rounded-t-md">
                  La firma
                </motion.div>
              )}
            </div>
            {/* Iceberg sumergido */}
            <div className="w-3/4 h-56 bg-gradient-to-b from-blue-100 to-transparent clip-path-iceberg flex flex-col pt-16 items-center text-center px-8 border-x border-b border-blue-200 rounded-b-[100px]">
              {step >= 4 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-blue-900 font-bold text-xl md:text-2xl leading-relaxed">
                  Explicación real &middot; Comprensión<br />Confianza &middot; Tiempo
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </SlideContainer>
  );
}

function PhaseNode({ text }: { text: string }) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="bg-blue-600 text-white font-black px-8 py-4 rounded-full flex items-center justify-center min-w-[160px] text-lg shadow-lg"
    >
      {text}
    </motion.div>
  );
}
function Arrow() {
  return (
    <motion.div initial={{ width: 0 }} animate={{ width: 40 }} className="h-[3px] bg-blue-600 relative">
       <div className="absolute right-0 -top-[5px] border-[6px] border-transparent border-l-blue-600" />
    </motion.div>
  );
}

export function Slide7({ onNext, onPrev }: SlideProps) {
  const [step, setStep] = useState(0);
  useSlideControls(step, 5, setStep, onNext, onPrev);
  
  useEffect(() => {
    const t1 = setTimeout(() => setStep(s => Math.max(s, 1)), 1000);
    const t2 = setTimeout(() => setStep(s => Math.max(s, 2)), 2000);
    const t3 = setTimeout(() => setStep(s => Math.max(s, 3)), 3000);
    const t4 = setTimeout(() => setStep(s => Math.max(s, 4)), 4000);
    const t5 = setTimeout(() => setStep(s => Math.max(s, 5)), 5000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, []);

  return (
    <SlideContainer>
      <div className="absolute top-6 md:top-8 left-0 right-0 flex justify-center z-50 pointer-events-none">
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 text-blue-600 px-4 py-2 md:px-6 md:py-2 rounded-full text-xs md:text-sm font-black tracking-widest uppercase shadow-sm">
          PRINCIPIO DE CONFIDENCIALIDAD Y PRIVACIDAD
        </div>
      </div>
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-3xl md:text-[40px] leading-[1.1] font-black uppercase tracking-tighter text-black mb-4 text-center mt-12"
      >
        La confianza no se firma.<br/><span className="text-blue-600">Se construye.</span>
      </motion.h1>

      <div className="flex flex-col items-center mb-0">
        <motion.div
          className="text-blue-600 mb-1"
        >
          {step === 0 ? <LockOpen size={56} strokeWidth={1.5} /> : <Lock size={56} strokeWidth={2} />}
        </motion.div>
      </div>

      <div className="flex flex-col items-center space-y-1 w-full max-w-md transform scale-75 md:scale-90">
        {step >= 2 && <DataNode text="Datos del participante" />}
        {step >= 3 && <DownArrow />}
        {step >= 3 && <DataNode text="Seudónimos / anonimización" />}
        {step >= 4 && <DownArrow />}
        {step >= 4 && <DataNode text="Custodia segura" />}
        {step >= 5 && <DownArrow />}
        {step >= 5 && <DataNode text="Publicación protegida" />}
      </div>

      {step >= 5 && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-2 text-base md:text-lg text-blue-600 font-bold tracking-wide text-center"
        >
          Identidad protegida. Confianza garantizada.
        </motion.p>
      )}
    </SlideContainer>
  );
}

function DataNode({ text }: { text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full border-2 border-blue-600 bg-blue-50 py-1.5 md:py-2 text-center rounded-lg text-blue-900 font-bold text-sm md:text-base tracking-widest shadow-md"
    >
      {text}
    </motion.div>
  );
}

function DownArrow() {
  return (
    <motion.div initial={{ height: 0 }} animate={{ height: 12 }} className="w-[3px] bg-blue-600 relative">
       <div className="absolute -bottom-1 -left-[5px] border-[6px] border-transparent border-t-blue-600" />
    </motion.div>
  );
}

export function Slide8({ onNext, onPrev }: SlideProps) {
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
      <div className="absolute top-6 md:top-8 left-0 right-0 flex justify-center z-50 pointer-events-none">
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 text-blue-600 px-4 py-2 md:px-6 md:py-2 rounded-full text-xs md:text-sm font-black tracking-widest uppercase shadow-sm text-center">
          PRINCIPIO DE PROTECCIÓN DE POBLACIONES VULNERABLES
        </div>
      </div>
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-3xl md:text-[40px] lg:text-[48px] leading-[1.1] font-black uppercase tracking-tighter text-black mb-4 text-center mt-14"
      >
        Proteger más a quienes<br/><span className="text-green-600">más lo necesitan.</span>
      </motion.h1>

      <div className="relative flex justify-center items-end h-24 md:h-32 w-full max-w-lg mb-6 border-b-2 border-gray-300">
        <div className="flex space-x-6 mb-2">
           <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 md:w-16 md:h-16 text-blue-600 opacity-90"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
           <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 md:w-16 md:h-16 text-blue-600 opacity-90"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
        </div>
        {step >= 1 && (
          <motion.svg
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute top-0 w-full h-full text-green-600"
            viewBox="0 0 100 50"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            preserveAspectRatio="none"
          >
            <path d="M 10 50 Q 50 0 90 50" strokeDasharray="1" strokeDashoffset="0" />
          </motion.svg>
        )}
      </div>

      {step >= 2 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-2 gap-3 md:gap-6 w-full max-w-3xl mb-4 transform scale-80 md:scale-90">
          <VulnNode text="Niños" />
          <VulnNode text="Migrantes" />
          <VulnNode text="Sobrevivientes de trauma" />
          <VulnNode text="Comunidades indígenas" />
        </motion.div>
      )}

      {step >= 3 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-3xl flex flex-col items-center mt-2 transform scale-80 md:scale-90">
          <div className="flex justify-between w-full text-xs md:text-sm font-bold text-gray-500 mb-1">
            <span>BAJA</span>
            <span className="text-green-600">ALTA</span>
          </div>
          <div className="relative w-full h-1.5 bg-gray-200 mb-4 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="absolute left-0 top-0 h-full bg-green-600"
            />
          </div>
          <p className="text-black font-medium text-base md:text-lg text-center mt-2">A mayor vulnerabilidad → <span className="text-green-600 font-black">mayor responsabilidad ética</span></p>
        </motion.div>
      )}
    </SlideContainer>
  );
}

function VulnNode({ text }: { text: string }) {
  return <div className="border border-gray-300 bg-gray-50 py-2.5 text-center rounded-lg text-sm md:text-base font-bold tracking-wide text-gray-800 shadow-sm">{text}</div>;
}
