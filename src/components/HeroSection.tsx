import { motion } from 'framer-motion';
import RetroCard from './RetroCard';

const HeroSection = () => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12 z-10">
      {/* Big "DECO" Text Behind Card */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute text-[15rem] md:text-[20rem] font-heading font-black text-neon-green select-none pointer-events-none"
        style={{
          textShadow: '0 0 80px rgba(0, 255, 163, 0.5)',
          zIndex: 1,
        }}
      >
        DECO
      </motion.h1>

      {/* Sub-header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative z-20 mb-8 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-heading font-black text-neon-green mb-2">
          🚩 나의 체크포인트
        </h2>
      </motion.div>

      {/* Card Container */}
      <div className="relative z-20">
        <RetroCard />
      </div>
    </div>
  );
};

export default HeroSection;

