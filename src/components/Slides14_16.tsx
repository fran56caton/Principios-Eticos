import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SlideProps, useSlideControls } from '../hooks';
import { SlideContainer } from './SlideContainer';
import { Landmark, Shield, Search, CheckCircle, Eye, Mailbox, BookOpen, Share2, Network, Brain, AlertTriangle } from 'lucide-react';

export function Slide14New({ onNext, onPrev }: SlideProps) {
  const [step, setStep] = useState(0);
  useSlideControls(step, 6, setStep, onNext, onPrev);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(s => Math.max(s, 1)), 1000);
    const t2 = setTimeout(() => setStep(s => Math.max(s, 2)), 2000);
    const t3 = setTimeout(() => setStep(s => Math.max(s, 3)), 3000);
    const t4 = setTimeout(() => setStep(s => Math.max(s, 4)), 4000);
    const t5 = setTimeout(() => setStep(s => Math.max(s, 5)), 5000);
    const t6 = setTimeout(() => setStep(s => Math.max(s, 6)), 6000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); clearTimeout(t6); };
  }, []);

  // nodes for radial diagram
  const nodes = [
    { text: "Evalúa proyectos", icon: <Search className="w-10 h-10 text-blue-600" />, borderColor: "border-blue-300", bgColor: "bg-blue-50" },
    { text: "Verifica consentim.", icon: <CheckCircle className="w-10 h-10 text-green-600" />, borderColor: "border-green-300", bgColor: "bg-green-50" },
    { text: "Supervisa ejecución", icon: <Eye className="w-10 h-10 text-purple-600" />, borderColor: "border-purple-300", bgColor: "bg-purple-50" },
    { text: "Recibe denuncias", icon: <Mailbox className="w-10 h-10 text-red-600" />, borderColor: "border-red-300", bgColor: "bg-red-50" },
    { text: "Forma en ética", icon: <BookOpen className="w-10 h-10 text-yellow-600" />, borderColor: "border-yellow-300", bgColor: "bg-yellow-50" }
  ];

  return (
    <SlideContainer bg="bg-white relative overflow-hidden">
      <div className="flex flex-col items-center justify-start pt-16 lg:pt-20 pb-8 w-full h-full p-4 lg:p-8 relative z-10 max-w-6xl mx-auto">
        <AnimatePresence>
          {step >= 0 && (
             <motion.h1
               initial={{ opacity: 0, y: -20 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-[clamp(1.8rem,4vw,3.5rem)] leading-[1.1] font-black uppercase tracking-tighter text-black mb-4 drop-shadow-sm text-center shrink-0"
             >
               ¿Quién vigila que <span className="text-blue-600">se haga bien?</span>
             </motion.h1>
          )}
        </AnimatePresence>

        <div className="relative w-full flex flex-col items-center justify-center flex-1 my-2 min-h-[500px]">
          {/* Central Node */}
          <AnimatePresence>
            {step >= 1 && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                className="relative z-20 flex flex-col items-center justify-center bg-white border-2 border-yellow-500 rounded-3xl px-8 py-6 lg:px-12 lg:py-8 shadow-xl mb-8 lg:mb-12 shrink-0"
              >
                <div className="text-yellow-500 mb-3 items-center flex justify-center relative">
                  <Landmark className="w-14 h-14 lg:w-16 lg:h-16" />
                  <Shield className="w-8 h-8 absolute -bottom-2 -right-2 bg-white rounded-full text-blue-600 p-0.5" />
                </div>
                <div className="font-black text-center text-xl lg:text-3xl text-black leading-tight tracking-tight">CEI — UNHEVAL</div>
                <div className="text-xs lg:text-sm font-bold text-gray-400 mt-2 tracking-widest uppercase">Comité de Ética de la Investigación</div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Connectors and Nodes */}
          <div className="w-full max-w-5xl flex flex-wrap items-center justify-center gap-4 lg:gap-6 z-10 px-2 pb-4">
            {nodes.map((node, i) => {
              return (
                <AnimatePresence key={i}>
                  {step >= 2 && step > i + 1 && (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0, y: 20 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      transition={{ type: "spring", bounce: 0.4, delay: i * 0.05 }}
                      className={`relative border-2 shadow-sm hover:shadow-md transition-shadow rounded-2xl p-4 lg:p-6 flex flex-col items-center justify-center w-[140px] lg:w-[180px] min-h-[130px] lg:min-h-[160px] flex-shrink-0 ${node.bgColor} ${node.borderColor}`}
                    >
                      <div className="mb-3 lg:mb-4 bg-white/80 p-3 lg:p-4 rounded-full shadow-sm">
                        {node.icon}
                      </div>
                      <div className="text-center font-black text-xs lg:text-[15px] leading-tight text-black">{node.text}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              );
            })}
          </div>
        </div>
      </div>
    </SlideContainer>
  );
}

export function Slide15New({ onNext, onPrev }: SlideProps) {
  const [step, setStep] = useState(0);
  useSlideControls(step, 3, setStep, onNext, onPrev);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(s => Math.max(s, 1)), 3000);
    const t2 = setTimeout(() => setStep(s => Math.max(s, 2)), 15000);
    const t3 = setTimeout(() => setStep(s => Math.max(s, 3)), 60000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <SlideContainer bg="bg-white relative overflow-hidden">
      {/* Particles effect (simulated with CSS for now) */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-100 via-white to-white" />

      <div className="flex flex-col w-full h-full pt-16 pb-8 px-4 md:px-8 relative z-10 max-w-7xl mx-auto items-center justify-start overflow-hidden">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[clamp(1.8rem,4vw,3.5rem)] leading-[1.1] font-black uppercase tracking-tighter text-black mb-4 lg:mb-6 drop-shadow-sm text-center shrink-0"
        >
          La ética también <span className="text-blue-600">evoluciona.</span>
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 w-full flex-1 min-h-0 mx-auto items-stretch pb-2">
          
          {/* Column 1 */}
          <AnimatePresence>
            {step >= 1 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 100 }}
                className="flex flex-col items-center bg-gray-50 border border-gray-100 rounded-2xl lg:rounded-3xl p-4 lg:p-6 shadow-sm h-full relative overflow-y-auto"
              >
                <div className="w-[8vh] h-[8vh] min-h-[40px] min-w-[40px] max-h-[64px] max-w-[64px] bg-white rounded-full flex items-center justify-center mb-2 lg:mb-4 shadow-sm border border-blue-100 shrink-0">
                  <Network className="w-1/2 h-1/2 text-blue-500" />
                </div>
                <h2 className="text-[clamp(1rem,1.5vw,1.3rem)] font-black uppercase tracking-widest text-center text-black mb-2 lg:mb-4 shrink-0">Ética digital</h2>
                
                <div className="w-full flex-1 min-h-0 flex flex-col items-center justify-center py-2">
                  <div className="border border-blue-400 bg-white rounded-lg p-2 text-[clamp(0.8rem,1.2vw,1.1rem)] font-black text-black text-center w-full shadow-sm shrink-0">
                    ¿Publicación pública?
                  </div>
                  <div className="h-3 lg:h-6 w-1 bg-blue-400 shrink-0"></div>
                  <div className="w-full border-t-[3px] border-blue-400 relative shrink-0">
                    <div className="absolute left-0 top-0 h-3 lg:h-6 w-1 bg-blue-400"></div>
                    <div className="absolute right-0 top-0 h-3 lg:h-6 w-1 bg-blue-400"></div>
                  </div>
                  <div className="flex w-full justify-between mt-3 lg:mt-6 px-1 gap-2 lg:gap-4 shrink-0">
                    <div className="border border-gray-300 bg-white rounded-lg flex-1 p-2 text-[clamp(0.7rem,1.1vw,1rem)] font-black text-black text-center shadow-sm flex items-center justify-center">Dato libre</div>
                    <div className="border border-gray-300 bg-white rounded-lg flex-1 p-2 text-[clamp(0.7rem,1.1vw,1rem)] font-black text-black text-center shadow-sm flex items-center justify-center">¿Expectativa<br/>de privacidad?</div>
                  </div>
                </div>

                <div className="mt-2 lg:mt-auto pt-4 border-t border-gray-200 text-center text-[clamp(0.75rem,1.1vw,1rem)] font-serif font-bold text-black leading-snug shrink-0">
                  "Sin consenso académico.<br/>La tendencia: solicitar consentimiento en comunidades semiprivadas."
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Column 2 */}
          <AnimatePresence>
            {step >= 2 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 100 }}
                className="flex flex-col items-center bg-gray-50 border border-gray-200 rounded-2xl lg:rounded-3xl p-4 lg:p-6 shadow-sm h-full relative overflow-y-auto"
              >
                <div className="w-[8vh] h-[8vh] min-h-[40px] min-w-[40px] max-h-[64px] max-w-[64px] bg-white rounded-full flex items-center justify-center mb-2 lg:mb-4 shadow-sm border border-yellow-200 shrink-0">
                  <Share2 className="w-1/2 h-1/2 text-yellow-500" />
                </div>
                <h2 className="text-[clamp(1rem,1.5vw,1.3rem)] font-black uppercase tracking-widest text-center text-black mb-2 lg:mb-4 shrink-0">Ética decolonial</h2>
                
                <div className="w-full flex-1 min-h-0 flex flex-col justify-center gap-4 lg:gap-5 items-center mt-4 shrink-0 py-2">
                  <div className="flex flex-col w-full text-[clamp(0.8rem,1.2vw,1.1rem)] font-black items-center text-black gap-1 bg-white p-3 rounded-lg border border-gray-300 shadow-sm relative pt-4 shrink-0">
                    <span className="absolute -top-3 bg-gray-100 px-2 py-0.5 text-[10px] text-gray-800 font-black uppercase tracking-widest rounded-full border border-gray-200 shadow-sm z-10">Antes</span>
                    <span className="text-center font-black mt-1">Experto estudia comunidad</span>
                    <span className="text-red-500 mt-0.5 font-black">↓</span>
                  </div>
                  <div className="flex flex-col w-full text-[clamp(0.8rem,1.2vw,1.1rem)] font-black items-center text-black gap-1 bg-white p-3 rounded-lg border border-yellow-400 border-b-4 shadow-sm relative pt-4 mt-2 shrink-0">
                    <span className="absolute -top-3 bg-yellow-100 px-2 py-0.5 text-[10px] text-yellow-800 font-black uppercase tracking-widest rounded-full border border-yellow-300 shadow-sm z-10">Ahora</span>
                    <span className="text-center mt-1">Diseño colaborativo</span>
                    <span className="text-yellow-600 mt-0.5 font-black">↑↓</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 lg:gap-2 justify-center mt-2 shrink-0">
                    <span className="text-[9px] lg:text-[10px] uppercase font-black bg-yellow-100 text-black px-2 py-1 rounded-full tracking-wider border border-yellow-400 shadow-sm">Colaborativa</span>
                    <span className="text-[9px] lg:text-[10px] uppercase font-black bg-yellow-100 text-black px-2 py-1 rounded-full tracking-wider border border-yellow-400 shadow-sm">Validada</span>
                    <span className="text-[9px] lg:text-[10px] uppercase font-black bg-yellow-100 text-black px-2 py-1 rounded-full tracking-wider border border-yellow-400 shadow-sm">Transformadora</span>
                  </div>
                </div>

                <div className="mt-4 lg:mt-auto pt-4 border-t border-gray-200 text-center text-[clamp(0.75rem,1.1vw,1rem)] font-serif font-black text-black shrink-0 w-full">
                  Ref: Mignolo · Quijano
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Column 3 */}
          <AnimatePresence>
            {step >= 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 100 }}
                className="flex flex-col items-center bg-gray-50 border border-gray-200 rounded-2xl lg:rounded-3xl p-4 lg:p-6 shadow-sm h-full relative overflow-y-auto"
              >
                <div className="w-[8vh] h-[8vh] min-h-[40px] min-w-[40px] max-h-[64px] max-w-[64px] bg-white rounded-full flex items-center justify-center mb-2 lg:mb-4 shadow-sm border border-green-200 shrink-0">
                  <Brain className="w-1/2 h-1/2 text-green-500" />
                </div>
                <h2 className="text-[clamp(1rem,1.5vw,1.3rem)] font-black uppercase tracking-widest text-center text-black mb-2 lg:mb-4 shrink-0">IA y datos</h2>
                
                <div className="w-full flex-1 min-h-0 flex flex-col items-center justify-center gap-2 lg:gap-4 mt-2 py-2">
                  <div className="border border-gray-400 bg-white rounded-lg p-2 text-[clamp(0.8rem,1.2vw,1.1rem)] font-black text-black text-center w-full shadow-sm shrink-0">
                    Voz / Experiencia / Identidad
                  </div>
                  <div className="h-3 lg:h-5 w-1 bg-green-500 shrink-0"></div>
                  <div className="border-2 border-green-500 bg-green-50 rounded-lg p-2 lg:p-3 text-[clamp(0.8rem,1.3vw,1.1rem)] font-black text-center w-full text-green-900 shadow-md shrink-0">
                    Procesamiento con IA
                  </div>
                  <div className="h-4 lg:h-6 w-1 bg-green-500 flex items-center justify-center relative shrink-0">
                    <span className="absolute bg-white text-green-800 text-[9px] lg:text-[11px] px-1.5 py-0.5 font-black rounded-full border-[2px] border-green-500 z-10 w-5 lg:w-6 h-5 lg:h-6 flex items-center justify-center">?</span>
                  </div>
                  <div className="border-[2px] border-dashed border-gray-400 bg-white rounded-lg p-2 lg:p-3 text-[clamp(0.8rem,1.1vw,1rem)] font-black text-center w-full text-black shadow-sm relative z-0 shrink-0">
                    ¿Consentimiento específico para IA?
                  </div>
                </div>

                <div className="mt-4 lg:mt-auto pt-4 border-t border-gray-200 text-center text-[clamp(0.75rem,1.1vw,1rem)] font-serif font-bold text-black leading-snug shrink-0 w-full">
                  "Debate en construcción.<br/>ATLAS.ti · ChatGPT para codificación."
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SlideContainer>
  );
}

export function Slide16New({ onNext, onPrev }: SlideProps) {
  const [step, setStep] = useState(0);
  useSlideControls(step, 8, setStep, onNext, onPrev);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(s => Math.max(s, 1)), 1000);
    const t2 = setTimeout(() => setStep(s => Math.max(s, 2)), 2000);
    const t3 = setTimeout(() => setStep(s => Math.max(s, 3)), 3000);
    const t4 = setTimeout(() => setStep(s => Math.max(s, 4)), 4000);
    const t5 = setTimeout(() => setStep(s => Math.max(s, 5)), 5000);
    const t6 = setTimeout(() => setStep(s => Math.max(s, 6)), 6000);
    const t7 = setTimeout(() => setStep(s => Math.max(s, 7)), 7000);
    const t8 = setTimeout(() => setStep(s => Math.max(s, 8)), 8000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); clearTimeout(t6); clearTimeout(t7); clearTimeout(t8); };
  }, []);

  return (
    <SlideContainer bg="bg-white relative overflow-hidden">
      {/* Decorative center line */}
      <motion.div 
        className="absolute left-0 top-1/3 h-[1px] bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent w-full z-0"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 3, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      />

      <div className="flex flex-col w-full h-full pt-16 pb-8 px-4 md:px-8 relative z-10 max-w-6xl mx-auto items-center justify-start overflow-hidden">
        
        {/* Titulo para consistencia */}
        <motion.h1
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] font-black uppercase tracking-tighter text-black mb-4 shrink-0 drop-shadow-sm text-center"
        >
           La síntesis <span className="text-blue-600">ética.</span>
        </motion.h1>

        <div className="w-full flex-1 min-h-0 flex flex-col md:flex-row items-center justify-center gap-4 lg:gap-16">
          
          <div className="flex flex-col justify-center space-y-2 lg:space-y-4 w-full max-w-md text-center md:text-left">
            <div className="space-y-1 lg:space-y-2 font-serif font-light text-[clamp(1.1rem,2.5vw,1.8rem)] text-black leading-snug">
              {step >= 0 && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}>La ética trasciende el formulario.</motion.div>}
              {step >= 1 && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}>Es la columna vertebral de toda investigación legítima.</motion.div>}
            </div>

            <div className="space-y-1 lg:space-y-1.5 mt-2 lg:mt-6 font-sans font-bold text-[clamp(0.9rem,1.5vw,1.2rem)] md:pl-4 md:border-l-4 border-yellow-400">
              {step >= 2 && <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} className="text-yellow-600 uppercase tracking-widest">El conocimiento vale por su justicia,</motion.div>}
              {step >= 3 && <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} className="text-yellow-600 uppercase tracking-widest">su honestidad</motion.div>}
              {step >= 4 && <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} className="font-black text-[clamp(1rem,1.8vw,1.3rem)] text-black md:mt-2 uppercase tracking-widest">y su capacidad de devolver.</motion.div>}
            </div>
          </div>

          <div className="w-full max-w-[200px] lg:max-w-xs flex items-center justify-center shrink-0 mb-4 md:mb-0">
            {step >= 5 && (
              <motion.div 
                initial={{ opacity: 0, rotate: -90, scale: 0.8 }} 
                animate={{ opacity: 1, rotate: 0, scale: 1 }} 
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="relative aspect-square w-full rounded-full shadow-xl flex items-center justify-center bg-white border-2 border-gray-100"
              >
                <div className="absolute inset-0 rounded-full border-[6px] lg:border-[10px] border-l-blue-500 border-t-yellow-500 border-r-green-500 border-b-gray-800 opacity-80" style={{ transform: 'rotate(45deg)'}}></div>
                <div className="absolute top-1 lg:top-2 left-1/2 -translate-x-1/2 -translate-y-full text-[8px] lg:text-[10px] font-black uppercase text-yellow-600 tracking-widest bg-white px-1 lg:px-2">Justicia</div>
                <div className="absolute top-1/2 right-0 translate-x-full -translate-y-1/2 text-[8px] lg:text-[10px] font-black uppercase text-green-600 tracking-widest bg-white px-1 lg:px-2">Honestidad</div>
                <div className="absolute bottom-1 lg:bottom-2 left-1/2 -translate-x-1/2 translate-y-full text-[8px] lg:text-[10px] font-black uppercase text-gray-800 tracking-widest bg-white px-1 lg:px-2">Devolución</div>
                <div className="absolute top-1/2 left-0 -translate-x-full -translate-y-1/2 text-[8px] lg:text-[10px] font-black uppercase text-blue-600 tracking-widest bg-white px-1 lg:px-2">Dignidad</div>
                
                <div className="text-xl md:text-3xl font-black text-black tracking-widest uppercase">Ética</div>
              </motion.div>
            )}
          </div>
        </div>

        <div className="w-full flex items-center justify-center px-4 mt-2 mb-2 max-w-5xl shrink-0">
          {step >= 6 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }} className="text-center">
              <p className="font-serif italic text-[clamp(1rem,2vw,1.4rem)] font-semibold text-black leading-snug drop-shadow-sm">
                "Ser investigador cualitativo ético no es solo saber los principios es cultivar la capacidad de incomodarse cuando algo no está bien, aunque todo esté formalmente en orden."
              </p>
              <p className="mt-2 text-[clamp(0.8rem,1.5vw,1.1rem)] font-black text-gray-800 uppercase tracking-widest">Espinoza Freire (2019)</p>
            </motion.div>
          )}
        </div>
      </div>
    </SlideContainer>
  );
}
