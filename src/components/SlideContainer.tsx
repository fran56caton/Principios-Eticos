import { ReactNode } from 'react';
import { motion } from 'motion/react';

export function SlideContainer({ children, bg = "bg-transparent" }: { children: ReactNode; bg?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className={`absolute inset-0 w-full h-full flex flex-col items-center justify-center overflow-hidden ${bg}`}
    >
      {children}
    </motion.div>
  );
}
