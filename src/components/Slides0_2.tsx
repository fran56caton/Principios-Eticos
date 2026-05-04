import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SlideProps, useSlideControls } from '../hooks';
import { SlideContainer } from './SlideContainer';

export function Slide0({ onNext, onPrev }: SlideProps) {
  const [step, setStep] = useState(0);
  const [introKey, setIntroKey] = useState(0);
  useSlideControls(step, 5, setStep, onNext, onPrev);

  useEffect(() => {
    if (step === 0) {
      const interval = setInterval(() => {
        setIntroKey(prev => prev + 1);
      }, 4000);
      return () => clearInterval(interval);
    }
    let t1: NodeJS.Timeout, t2: NodeJS.Timeout;
    if (step === 1) {
      t1 = setTimeout(() => {
        setStep(Math.max(2, step));
      }, 12600);
    }
    if (step === 2) {
      t2 = setTimeout(() => {
        setStep(Math.max(3, step));
      }, 3160);
    }
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [step, setStep]);

  return (
    <SlideContainer bg="bg-white relative overflow-hidden">
      {/* Background Graphic to make it striking */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg viewBox="0 0 100 100" className="w-full h-full text-blue-900" fill="currentColor">
          <circle cx="50" cy="50" r="40" />
        </svg>
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row items-center justify-center max-w-5xl w-full h-full z-20 px-12 absolute inset-0 mx-auto gap-8 md:gap-16 bg-white"
          >
            <div key={introKey} className="text-5xl md:text-8xl font-black text-blue-900 tracking-widest uppercase flex flex-col justify-center text-center md:text-center shrink-0" style={{ fontFamily: 'serif' }}>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
                }}
                className="mb-2 flex justify-center"
              >
                {"BUENAS".split("").map((char, index) => (
                  <motion.span
                    key={index}
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.div>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 1.0 } }
                }}
                className="text-gray-800 font-light flex justify-center"
              >
                {"TARDES".split("").map((char, index) => (
                  <motion.span
                    key={index}
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.div>
            </div>
            <img 
              src="https://img.freepik.com/foto-gratis/silueta-masculina-traje-estricto-tomando-notas-vista-lateral-sombra-detras-iluminado-fondo-blanco-joven_140725-161501.jpg?semt=ais_hybrid&w=740&q=8" 
              alt="Notas" 
              className="w-[350px] md:w-[450px] h-auto object-contain rounded-2xl shadow-2xl border border-gray-100 shrink-0"
            />
          </motion.div>
        )}

        {step > 0 && step < 4 && (
        <motion.div
          key="story"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center text-center max-w-6xl w-full h-full z-10 px-4 absolute inset-0 pt-20 pb-16 bg-white"
        >
          {step >= 1 && (
            <div className="relative text-3xl md:text-4xl lg:text-5xl font-light text-gray-800 leading-relaxed max-w-5xl mb-8 mt-12 md:mt-0 mx-auto">
               <Typewriter 
                 text="Una estudiante de 17 años, en una entrevista cualitativa sobre violencia familiar, rompe en llanto y les confiesa que su padrastro la agrede." 
                 delay={0} 
                 speed={80}
               />
               <TearsEffect />
            </div>
          )}

          {step >= 2 && (
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }} 
               animate={{ opacity: 1, scale: 1 }} 
               transition={{ duration: 1 }}
               className="relative w-full max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl mb-12 border-4 border-gray-100 mt-4 md:mt-8"
            >
              <img 
                src="https://observatorioviolenciajunin.pe/wp-content/uploads/2024/11/VIOLENCIA-FAMILIAR-2-768x506.jpeg" 
                alt="Violencia Familiar" 
                className="w-full h-[45vh] object-cover filter brightness-75 scale-105 hover:scale-100 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 md:p-12 text-left">
                <div className="text-gray-300 font-bold uppercase tracking-widest mb-4 text-sm md:text-base">
                  <Typewriter text="Y les dice:" delay={0.5} speed={60} />
                </div>
                {step >= 3 && (
                  <div className="text-white text-2xl md:text-4xl font-black leading-tight italic drop-shadow-xl border-l-4 border-blue-500 pl-6">
                    <Typewriter 
                      text="“No quiero que nadie se entere. Solo quería decírselo a alguien.”" 
                      delay={0} 
                      speed={50}
                    />
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="y-tu"
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
            className="text-black font-extrabold text-[10rem] tracking-tighter absolute inset-0 flex items-center justify-center z-20 bg-white"
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            >
              ¿Y TÚ?
            </motion.div>
          </motion.div>
        )}

        {step === 5 && (
          <motion.div
            key="dilemma-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center absolute inset-0 z-10 bg-white"
          >
            <div className="text-3xl md:text-4xl font-light mb-12 space-y-4 text-gray-600 text-center">
              <Typewriter text="Hacer lo correcto" delay={0} speed={40} />
              <div className="h-2"></div>
              <Typewriter text="no siempre coincide" delay={1} speed={40} />
              <div className="h-2"></div>
              <Typewriter text="con seguir la regla." delay={2} speed={40} />
            </div>

            <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 3.5, duration: 1 }}
               className="text-blue-600 text-center space-y-2 mt-8"
             >
               <p className="text-3xl md:text-4xl font-light">La ética no se memoriza.</p>
               <p className="text-3xl md:text-4xl font-light">No se firma.</p>
               <p className="text-7xl md:text-8xl font-black mt-6 tracking-tight">Se decide.</p>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SlideContainer>
  );
}

function EndlessTypewriter({ text, speed = 80, delay = 0, pause = 1000 }: { text: string; speed?: number; delay?: number; pause?: number }) {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    let interval: NodeJS.Timeout;
    
    const startTyping = () => {
      setDisplayed('');
      let i = 0;
      
      interval = setInterval(() => {
        if (i < text.length) {
          setDisplayed(text.substring(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
          timeout = setTimeout(startTyping, pause);
        }
      }, speed);
    };
    
    const initialDelay = setTimeout(startTyping, delay);
    return () => {
      clearTimeout(initialDelay);
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [text, speed, delay, pause]);

  return <span>{displayed}</span>;
}

function Typewriter({ text, delay, speed = 80 }: { text: string; delay: number; speed?: number }) {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const startDelay = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayed(text.substring(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
        }
      }, speed);
      return () => clearInterval(interval);
    }, delay * 1000);

    return () => {
      clearTimeout(startDelay);
    };
  }, [text, delay, speed]);

  return (
    <span>
      {displayed}
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="inline-block w-[3px] bg-blue-500 ml-1 h-[0.9em] align-middle"
      />
    </span>
  );
}

function TearsEffect() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-visible">
      {[...Array(4)].map((_, i) => (
        <motion.div
           key={i}
           className="absolute text-blue-400 opacity-60"
           initial={{ y: 0, opacity: 0, scale: 0.5 }}
           animate={{ y: 60, opacity: [0, 1, 0], scale: 1.2 }}
           transition={{ 
             duration: 1.5 + Math.random(), 
             repeat: Infinity, 
             delay: 3 + Math.random() * 2,
             ease: "linear" 
           }}
           style={{ left: `${20 + Math.random() * 60}%`, bottom: `-20px` }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1">
            <path d="M12 21.5c-3.5 0-6-3-6-6.502C6 11.238 12 3 12 3s6 8.238 6 11.998c0 3.502-2.5 6.502-6 6.502Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

export function Slide1({ onNext, onPrev }: SlideProps) {
  const [step, setStep] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useSlideControls(step, 0, setStep, onNext, onPrev);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <SlideContainer bg="bg-white relative text-black overflow-hidden">
      {/* Dynamic Glow */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gray-50 blur-[120px] pointer-events-none z-0"
        animate={{
          x: mousePosition.x * 2 - 400,
          y: mousePosition.y * 2 - 400,
        }}
        transition={{ type: 'spring', stiffness: 40, damping: 30 }}
      />

      <div className="z-10 w-full max-w-6xl px-4 pt-16 pb-4 md:px-8 md:pt-20 md:pb-6 flex flex-col h-full justify-between relative">
        {/* TOP HUD: Logos and University Name */}
        <motion.div 
          className="flex items-center justify-between w-full shrink-0"
          animate={{ x: mousePosition.x * 0.5, y: mousePosition.y * 0.5 }}
          transition={{ type: 'spring', stiffness: 100, damping: 30 }}
        >
          {/* Logo Career (Left) */}
          <div className="h-20 md:h-28 w-24 md:w-36 flex items-center justify-start shrink-0 hover:scale-110 transition-transform duration-300">
             <img 
               src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsYHRx9TzBW3J9Fcw2yajYy373jaX-Iebbdg&s" 
               alt="Matemática y Física" 
               className="h-full w-full object-contain object-left drop-shadow-md mix-blend-multiply"
               onError={(e) => {
                 (e.target as HTMLImageElement).style.display = 'none';
                 (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
               }}
             />
          </div>

          <div className="flex flex-col items-center flex-1 text-center space-y-1 md:space-y-2">
            <h3 className="text-gray-900 text-xs md:text-sm tracking-[0.4em] uppercase font-bold">
              Universidad Nacional
            </h3>
            <h2 className="text-black text-xl md:text-3xl lg:text-4xl tracking-widest font-black uppercase mt-1 mb-1 drop-shadow-sm">
              Hermilio Valdizán
            </h2>
            <p className="text-gray-800 text-[10px] md:text-xs tracking-[0.3em] md:tracking-[0.4em] uppercase font-bold">
              Carrera &middot; Matemática y Física
            </p>
          </div>

          {/* Logo UNHEVAL (Right) */}
          <div className="h-20 md:h-28 w-24 md:w-36 flex items-center justify-end shrink-0 hover:scale-110 transition-transform duration-300">
             <img 
               src="https://webs.unheval.edu.pe/public/uploads/archivos/generico/147/0_147_1760999511_0.png" 
               alt="UNHEVAL" 
               className="h-full w-full object-contain object-right drop-shadow-md mix-blend-multiply"
               onError={(e) => {
                 (e.target as HTMLImageElement).style.display = 'none';
                 (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
               }}
             />
          </div>
        </motion.div>

        {/* MAIN CENTER: Title */}
        <motion.div 
          className="flex flex-col items-start justify-center flex-1 w-full pl-0 min-h-[30vh]"
          animate={{ x: mousePosition.x * 1.2, y: mousePosition.y * 1.2 }}
          transition={{ type: 'spring', stiffness: 80, damping: 25 }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-[32px] md:text-[56px] xl:text-[72px] leading-[1.1] font-black text-black tracking-tight font-sans drop-shadow-sm"
          >
            Principios éticos aplicados<br/>
            a la investigación cualitativa.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="w-full flex justify-start md:pl-24 mt-6 md:mt-8"
          >
            <p className="text-[#2563eb] text-lg md:text-[24px] italic font-serif font-bold">
              Investigar también es una forma de cuidar.
            </p>
          </motion.div>
        </motion.div>

        {/* BOTTOM: Footer with Details */}
        <div className="w-full border-t border-black/20 pt-3 md:pt-4 mt-2 md:mt-4 shrink-0 relative bg-white">
          <div className="flex flex-col md:flex-row justify-between items-start gap-4 px-2">
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
               whileHover={{ scale: 1.02 }}
               className="flex flex-col space-y-1 cursor-default"
            >
              <h4 className="text-[#2563eb] text-[10px] md:text-[12px] tracking-[0.4em] md:tracking-[0.5em] font-black uppercase mb-1">Docente</h4>
              <p className="text-black font-black text-xs md:text-[15px] tracking-widest">
                Dra. GAVIDIA MEDRANO JUDITH ESTHER
              </p>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
               className="flex flex-col space-y-1 md:items-end md:text-right mt-2 md:mt-0"
            >
              <h4 className="text-[#2563eb] text-[10px] md:text-[12px] tracking-[0.4em] md:tracking-[0.5em] font-black uppercase mb-1">Estudiantes</h4>
              <div className="flex flex-col space-y-1 text-black font-black text-[11px] md:text-[14px] tracking-widest">
                <motion.p whileHover={{ x: -10, color: '#2563eb' }} className="transition-colors cursor-default uppercase">CATON ALANIA FRAN</motion.p>
                <motion.p whileHover={{ x: -10, color: '#2563eb' }} className="transition-colors cursor-default uppercase">ESPINOZA AQUINO CLARITA BERENICE</motion.p>
                <motion.p whileHover={{ x: -10, color: '#2563eb' }} className="transition-colors cursor-default uppercase">ECHEVARRIA CARDENAS ZENOVIO</motion.p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </SlideContainer>
  );
}

export function Slide2({ onNext, onPrev }: SlideProps) {
  const [step, setStep] = useState(0);
  useSlideControls(step, 0, setStep, onNext, onPrev);

  return (
    <SlideContainer>
      <div className="relative flex flex-col items-center w-full max-w-5xl">
        <div className="flex w-full items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-light text-right w-5/12 text-gray-600"
          >
            ¿Investigamos <span className="font-extrabold text-blue-600 uppercase tracking-wide">Sobre</span> las personas...
          </motion.div>
          
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: '30vh' }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="w-[3px] bg-gray-300 mx-8 md:mx-12 lg:mx-16"
          />

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="text-4xl md:text-5xl lg:text-6xl font-light text-left w-5/12 text-gray-600"
          >
            ...o <span className="font-extrabold text-[#1565C0] uppercase tracking-wide">Con</span> ellas?
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="mt-16 md:mt-24 text-black text-xl md:text-2xl font-bold tracking-widest uppercase"
        >
          La preposición lo cambia todo.
        </motion.p>
      </div>
    </SlideContainer>
  );
}
