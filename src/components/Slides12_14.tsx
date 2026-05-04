import { useState, MouseEvent, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SlideProps, useSlideControls } from '../hooks';
import { SlideContainer } from './SlideContainer';
import { Users, FileText, UserCircle, Globe2, GitBranch } from 'lucide-react';

export function Slide12({ onNext, onPrev }: SlideProps) {
  const [step, setStep] = useState(0);
  useSlideControls(step, 5, setStep, onNext, onPrev);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(s => Math.max(s, 1)), 2000);
    const t2 = setTimeout(() => setStep(s => Math.max(s, 2)), 5000);
    const t3 = setTimeout(() => setStep(s => Math.max(s, 3)), 10000);
    const t4 = setTimeout(() => setStep(s => Math.max(s, 4)), 15000);
    const t5 = setTimeout(() => setStep(s => Math.max(s, 5)), 20000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); };
  }, []);

  return (
    <SlideContainer bg="bg-white relative overflow-hidden">
      <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(0,0,0,0.03)_2px,transparent_2px),linear-gradient(90deg,rgba(0,0,0,0.03)_2px,transparent_2px)] bg-[size:60px_60px]" />
      
      <div className="flex flex-col w-full h-full pt-20 pb-8 px-4 md:px-8 relative z-10 max-w-6xl mx-auto items-center justify-center overflow-hidden">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[clamp(1.8rem,4vw,3.5rem)] font-black leading-[1.1] text-black mb-6 lg:mb-10 z-10 text-center uppercase tracking-tighter shrink-0"
        >
          La ética opera en <span className="text-blue-600">cuatro frentes.</span>
        </motion.h1>

        <div className="relative w-full grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 z-10 shrink-0">
          <Quadrant
            show={step >= 1}
            icon={<Users className="w-8 h-8 lg:w-10 lg:h-10 text-blue-600" />}
            title="CON participantes"
            subtitle="Autonomía · Consentimiento · Vulnerables"
            borderColor="border-blue-600"
            bg="bg-blue-50"
          />
          <Quadrant
            show={step >= 2}
            icon={<FileText className="w-8 h-8 lg:w-10 lg:h-10 text-green-600" />}
            title="CON los datos"
            subtitle="Confidencialidad · Integridad científica"
            borderColor="border-green-600"
            bg="bg-green-50"
          />
          <Quadrant
            show={step >= 3}
            icon={<UserCircle className="w-8 h-8 lg:w-10 lg:h-10 text-purple-600" />}
            title="CON uno mismo"
            subtitle="Reflexividad · Posicionalidad"
            borderColor="border-purple-600"
            bg="bg-purple-50"
          />
          <Quadrant
            show={step >= 4}
            icon={<Globe2 className="w-8 h-8 lg:w-10 lg:h-10 text-orange-600" />}
            title="CON la comunidad"
            subtitle="Justicia · Devolver los resultados"
            borderColor="border-orange-600"
            bg="bg-orange-50"
          />

          {step >= 5 && (
            <motion.svg
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.1 }}
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path d="M 10 10 L 90 90 M 90 10 L 10 90" stroke="black" strokeWidth="1" strokeDasharray="2 2" />
            </motion.svg>
          )}
        </div>
      </div>
    </SlideContainer>
  );
}

function Quadrant({ show, icon, title, subtitle, borderColor, bg }: any) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className={`flex flex-col items-center text-center p-4 lg:p-6 ${bg} border-2 rounded-2xl ${borderColor} shadow-md h-full justify-center`}
        >
          <div className="mb-3 lg:mb-4 bg-white p-3 lg:p-4 justify-center items-center flex rounded-full shadow-sm">{icon}</div>
          <h2 className="text-[clamp(1.1rem,1.8vw,1.5rem)] font-black text-black mb-1 lg:mb-2 tracking-widest uppercase">{title}</h2>
          <p className="text-gray-700 font-bold text-[clamp(0.8rem,1.2vw,1rem)] leading-snug tracking-wide">{subtitle}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Slide13({ onNext, onPrev }: SlideProps) {
  const [step, setStep] = useState(0);
  const [activeTooltip, setActiveTooltip] = useState<number | null>(null);
  useSlideControls(step, 4, setStep, onNext, onPrev);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(s => Math.max(s, 1)), 0);
    const t2 = setTimeout(() => setStep(s => Math.max(s, 2)), 20000);
    const t3 = setTimeout(() => setStep(s => Math.max(s, 3)), 40000);
    const t4 = setTimeout(() => setStep(s => Math.max(s, 4)), 60000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, []);

  const dilemmas = [
    { left: "Tiempo académico", right: "Tiempo del informante", tip: "Presión de publicar vs ritmos comunitarios naturales." },
    { left: "Identidad", right: "Transparencia", tip: "Ocultar detalles para proteger vs necesidad de contexto rico." },
    { left: "Intimidad", right: "Distancia profesional", tip: "Implicarse emocionalmente vs mantener neutralidad metodológica." },
    { left: "Reciprocidad", right: "Consentimiento formal", tip: "El vínculo humano vs el documento legal y burocrático." }
  ];

  const handleDilemmaClick = (e: MouseEvent, index: number) => {
    e.stopPropagation();
    setActiveTooltip(activeTooltip === index ? null : index);
  };

  return (
    <SlideContainer bg="bg-gray-50 relative overflow-hidden">
      {/* Partículas */}
      <div className="absolute inset-0 z-0 overflow-hidden opacity-[0.15]">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [Math.random() * 800, -100],
              x: Math.random() * 1000 - 500,
              opacity: [0, 1, 0]
            }}
            transition={{ duration: 5 + Math.random() * 5, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-0 w-2 h-2 bg-blue-600 rounded-full"
            style={{ left: `${Math.random() * 100}%` }}
          />
        ))}
      </div>

      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-[clamp(1.8rem,4vw,3.5rem)] font-black text-black mb-6 z-10 text-center uppercase tracking-tighter leading-[1.1] px-4 shrink-0"
      >
        La ética real vive en los <span className="text-blue-600">dilemas.</span>
      </motion.h1>

      <div className="z-10 mb-6 transform scale-75">
        <GitBranch className="w-16 h-16 text-gray-300 transform rotate-180" strokeWidth={2} />
      </div>

      <div className="w-full max-w-4xl flex flex-col space-y-6 z-10 relative">
        {dilemmas.map((d, index) => (
          <AnimatePresence key={index}>
            {step > index && (
              <motion.div
                initial={{ opacity: 0, x: (index % 2 === 0 ? -30 : 30) }}
                animate={{ opacity: 1, x: 0 }}
                onClick={(e) => handleDilemmaClick(e, index)}
                className="relative flex items-center justify-between bg-white border-2 border-gray-200 px-10 py-5 rounded-xl text-lg md:text-xl font-bold cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors group shadow-sm"
              >
                <span className="w-2/5 text-right text-gray-600 group-hover:text-blue-900 transition-colors uppercase tracking-widest">{d.left}</span>
                <div className="flex-1 flex justify-center text-blue-600 font-light">
                  <span className="text-2xl mx-4">⟷</span>
                </div>
                <span className="w-2/5 text-left text-gray-600 group-hover:text-blue-900 transition-colors uppercase tracking-widest">{d.right}</span>

                {/* Tooltip */}
                <AnimatePresence>
                  {activeTooltip === index && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-gray-800 border-2 border-gray-900 text-white text-base md:text-lg font-medium px-6 py-3 rounded-lg shadow-2xl w-[360px] text-center z-50 pointer-events-none tracking-wide"
                    >
                      {d.tip}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>
      
      {step > 0 && <p className="absolute bottom-12 text-base text-gray-500 font-bold uppercase tracking-widest">Haz clic en una tensión para ver el dilema</p>}
    </SlideContainer>
  );
}

export function Slide14({ onNext, onPrev }: SlideProps) {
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
    <SlideContainer bg="bg-white">
      <div className="flex flex-col items-center justify-center text-center max-w-5xl space-y-4 px-4 w-full">
        {step >= 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }} className="text-[clamp(1.5rem,3vw,2.5rem)] font-black text-gray-600 uppercase tracking-widest leading-tight shrink-0">
            Cumplir con la ética
          </motion.div>
        )}
        {step >= 1 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }} className="text-[clamp(1.5rem,3vw,2.5rem)] font-black text-gray-600 mb-8 uppercase tracking-widest leading-tight shrink-0">
            no es lo mismo
          </motion.div>
        )}
        {step >= 2 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 2 }} className="text-[clamp(2rem,5vw,5rem)] font-black text-blue-600 tracking-tighter uppercase mt-4 mb-4 lg:mb-12 shrink-0">
            que SER ético.
          </motion.div>
        )}

        <div className="mt-8 lg:mt-24 space-y-4 lg:space-y-6">
          {step >= 3 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }} className="text-[clamp(1.2rem,2vw,2rem)] font-medium text-gray-600 tracking-wide shrink-0">
              El manual dice qué hacer.
            </motion.div>
          )}
          {step >= 4 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }} className="text-[clamp(1.5rem,2.5vw,2.5rem)] font-black text-black tracking-wide mt-2 lg:mt-4 shrink-0">
              La ética dice por qué hacerlo.
            </motion.div>
          )}
        </div>
      </div>
    </SlideContainer>
  );
}
