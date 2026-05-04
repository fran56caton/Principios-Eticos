import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { SlideProps, useSlideControls } from '../hooks';
import { SlideContainer } from './SlideContainer';
import { Scale, ShieldCheck, Star, CircleHelp, MessageSquareWarning } from 'lucide-react';
import QRCode from 'react-qr-code';

export function SlideFinal({ onNext, onPrev }: SlideProps) {
  const [step, setStep] = useState(0);
  useSlideControls(step, 0, setStep, onNext, onPrev);

  return (
    <SlideContainer bg="bg-white relative overflow-hidden">
      {/* Background Particles (Rising and Rotating) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => {
          const size = Math.random() * 10 + 5;
          const colors = ['#F5A623', '#42A5F5', '#2ECC71', '#FF6B9D', '#FFD700'];
          const color = colors[Math.floor(Math.random() * colors.length)];
          const left = Math.random() * 100;
          const delay = Math.random() * 5;
          const duration = Math.random() * 5 + 5;

          return (
            <motion.div
              key={i}
              className="absolute bottom-0 rounded-sm"
              style={{
                width: size,
                height: size,
                left: `${left}%`,
                backgroundColor: color,
                opacity: 0.6,
                borderRadius: i % 2 === 0 ? '50%' : '2px', // Mix circles and squares
              }}
              initial={{ y: 200, opacity: 0, rotate: 0 }}
              animate={{ 
                y: -1000, 
                opacity: [0, 1, 0],
                rotate: 720
              }}
              transition={{
                duration: duration,
                repeat: Infinity,
                delay: delay,
                ease: "linear"
              }}
            />
          );
        })}

        {/* Floating Outline SVGs in corners */}
        <motion.div 
          className="absolute top-[15%] left-[10%] text-blue-200"
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Star className="w-24 h-24" strokeWidth={1} />
        </motion.div>

        <motion.div 
          className="absolute bottom-[20%] right-[10%] text-green-200"
          animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <Scale className="w-28 h-28" strokeWidth={1} />
        </motion.div>

        <motion.div 
          className="absolute top-[20%] right-[15%] text-yellow-200"
          animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >
          <CircleHelp className="w-20 h-20" strokeWidth={1} />
        </motion.div>

        <motion.div 
          className="absolute bottom-[25%] left-[15%] text-pink-200"
          animate={{ y: [0, 15, 0], rotate: [0, -15, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <MessageSquareWarning className="w-20 h-20" strokeWidth={1} />
        </motion.div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full max-w-5xl mx-auto px-4 lg:px-8">
        
        {/* Top Golden Line */}
        <motion.div 
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="h-[2px] w-[200px] md:w-[320px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent mb-8"
        />

        {/* Center pulse icon */}
        <motion.div
           animate={{ scale: [1, 1.2, 1, 1.1, 1] }}
           transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1.5, delay: 3 }}
           className="mb-4"
        >
          <ShieldCheck className="w-12 h-12 lg:w-16 lg:h-16 text-yellow-500 fill-yellow-100" strokeWidth={2} />
        </motion.div>

        {/* Title */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.8 }}
           className="text-center flex flex-col items-center relative z-20"
        >
          <h1 className="text-[clamp(3.5rem,6vw,5rem)] font-black leading-none tracking-tighter uppercase mb-2">
            <span className="bg-clip-text text-transparent bg-[linear-gradient(110deg,#d97706,45%,#fbbf24,55%,#d97706)] bg-[length:200%_100%] animate-[shimmer_3s_infinite] drop-shadow-sm">
              ¡Gracias
            </span>
          </h1>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-light text-gray-800 leading-tight">
            por su atención!
          </h2>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-6 text-[clamp(0.75rem,1.2vw,1rem)] uppercase tracking-[3px] lg:tracking-[5px] text-gray-500 font-medium text-center"
        >
          Principios Éticos · Investigación Cualitativa · UNHEVAL
        </motion.div>

        {/* Middle Golden Line */}
        <motion.div 
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 2, ease: "easeOut" }}
          className="h-[2px] w-[150px] md:w-[240px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent mt-8 mb-10"
        />

        {/* Bottom Split Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 w-full max-w-3xl"
        >
          {/* Left: QR Code */}
          <div className="flex flex-col items-center">
            <motion.div 
              animate={{ boxShadow: ['0 0 0 0 rgba(245,166,35,0.4)', '0 0 0 15px rgba(245,166,35,0)', '0 0 0 0 rgba(245,166,35,0)'] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="bg-white p-2 rounded-2xl border-2 border-yellow-400 flex items-center justify-center w-[120px] h-[120px] lg:w-[140px] lg:h-[140px] overflow-hidden"
            >
              <QRCode 
                value="https://drive.google.com/file/d/1nRu0-W8vkG_Gf5Zcy2Z6ESm6p0Cn-7IL/view?usp=sharing"
                size={120}
                style={{ height: "100%", width: "100%" }}
                fgColor="#000000"
              />
            </motion.div>
            <span className="mt-3 text-yellow-600 font-bold text-[10px] lg:text-xs uppercase tracking-[2px]">
              Escanea · Conecta
            </span>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px h-24 bg-gradient-to-b from-transparent via-yellow-400 to-transparent" />

          {/* Right: Quote */}
          <div className="flex flex-col justify-center border-l-2 border-yellow-400 pl-4 md:pl-6 py-2 max-w-[280px] lg:max-w-[320px]">
            <p className="font-serif italic text-gray-700 text-[clamp(0.85rem,1.3vw,1.1rem)] leading-snug">
              "Ser investigador ético no es solo saber los principios 
              es cultivar la capacidad de incomodarse cuando algo no está bien."
            </p>
            <span className="mt-4 text-yellow-600/80 font-bold text-[9px] lg:text-[10px] uppercase tracking-wider">
              — Espinoza Freire, 2019
            </span>
          </div>
        </motion.div>

        {/* Badges */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.6 }}
          className="flex flex-wrap justify-center gap-3 lg:gap-4 mt-12 max-w-4xl"
        >
          <Badge text="Autonomía" colorClass="text-blue-600 border-blue-400 bg-blue-50" delay={2.8} />
          <Badge text="Justicia" colorClass="text-yellow-600 border-yellow-400 bg-yellow-50" delay={3.0} />
          <Badge text="Integridad" colorClass="text-green-600 border-green-400 bg-green-50" delay={3.2} />
          <Badge text="Reflexividad" colorClass="text-blue-600 border-blue-400 bg-blue-50" delay={3.4} />
          <Badge text="Consentimiento" colorClass="text-yellow-600 border-yellow-400 bg-yellow-50" delay={3.6} />
          <Badge text="Dignidad" colorClass="text-green-600 border-green-400 bg-green-50" delay={3.8} />
        </motion.div>

        {/* Bottom Line */}
        <motion.div 
           initial={{ scaleX: 0 }}
           animate={{ scaleX: 1 }}
           transition={{ duration: 1.2, delay: 3.4, ease: "easeOut" }}
           className="h-[2px] w-[150px] md:w-[240px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent mt-12 mb-4"
        />

        {/* Footer */}
        <motion.div
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 3.6 }}
           className="text-gray-400 text-[9px] lg:text-[11px] tracking-[2px] uppercase font-bold"
        >
          Postgrado · UNHEVAL · Huánuco, Perú
        </motion.div>

      </div>
    </SlideContainer>
  );
}

function Badge({ text, colorClass, delay }: { text: string, colorClass: string, delay: number }) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", bounce: 0.6, delay: delay }}
      className={`px-4 py-1.5 rounded-full border text-[10px] lg:text-xs font-black uppercase tracking-wider shadow-sm ${colorClass}`}
    >
      {text}
    </motion.div>
  );
}
