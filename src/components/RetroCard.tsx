import Tilt from 'react-parallax-tilt';
import { RiDiscordFill } from 'react-icons/ri';
import { motion } from 'framer-motion';

const RetroCard = () => {
  const progress = 75; // Progress percentage for LVL 9231

  return (
    <Tilt
      className="w-full max-w-md"
      tiltMaxAngleX={15}
      tiltMaxAngleY={15}
      perspective={1000}
      transitionSpeed={2000}
      scale={1.02}
      glareEnable={true}
      glareMaxOpacity={0.2}
      glareColor="#00FFA3"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative bg-neon-green p-6 rounded-lg shadow-neon"
      >
        {/* Header with LVL and Progress Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-deep-black font-heading text-2xl font-black">
              LVL 9231
            </h2>
          </div>
          <div className="w-full h-3 bg-deep-black rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, delay: 0.3 }}
              className="h-full bg-neon-green shadow-neon-sm"
            />
          </div>
        </div>

        {/* Image Area - Pixel Art Placeholder */}
        <div className="mb-4 bg-deep-black rounded-lg overflow-hidden aspect-square flex items-center justify-center">
          <div className="w-full h-full bg-gradient-to-br from-dark-green to-deep-black flex items-center justify-center">
            <div className="text-neon-green font-mono text-4xl opacity-50">
              🎨
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="mb-4 space-y-2">
          <h3 className="text-deep-black font-heading text-3xl font-black">
            Bonsai
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-deep-black font-mono text-sm font-bold">
              CHECKPOINT 2025
            </span>
          </div>
        </div>

        {/* Footer with Discord Icon */}
        <div className="flex items-center justify-end pt-4 border-t-2 border-deep-black">
          <RiDiscordFill className="text-deep-black text-2xl" />
        </div>
      </motion.div>
    </Tilt>
  );
};

export default RetroCard;

