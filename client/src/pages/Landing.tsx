import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Landing page with animated Monopoly theme
 * Features: City skyline, flying money, rotating dice, particle effects
 */
export default function Landing() {
  const [, setLocation] = useLocation();
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  // Generate floating particles
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
      }));
      setParticles(newParticles);
    };
    generateParticles();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Animated background gradient overlay */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/10 to-transparent" />
      </div>

      {/* Floating particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 bg-yellow-400 rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      {/* Animated city skyline */}
      <div className="absolute bottom-0 left-0 right-0 h-48 opacity-20">
        <svg
          viewBox="0 0 1200 300"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Building 1 */}
          <rect x="50" y="150" width="80" height="150" fill="#fbbf24" />
          <rect x="60" y="160" width="12" height="15" fill="#1e293b" />
          <rect x="80" y="160" width="12" height="15" fill="#1e293b" />
          <rect x="60" y="185" width="12" height="15" fill="#1e293b" />
          <rect x="80" y="185" width="12" height="15" fill="#1e293b" />

          {/* Building 2 */}
          <rect x="200" y="100" width="100" height="200" fill="#fbbf24" />
          <rect x="215" y="115" width="12" height="15" fill="#1e293b" />
          <rect x="240" y="115" width="12" height="15" fill="#1e293b" />
          <rect x="265" y="115" width="12" height="15" fill="#1e293b" />
          <rect x="215" y="145" width="12" height="15" fill="#1e293b" />
          <rect x="240" y="145" width="12" height="15" fill="#1e293b" />
          <rect x="265" y="145" width="12" height="15" fill="#1e293b" />

          {/* Building 3 */}
          <rect x="400" y="120" width="90" height="180" fill="#fbbf24" />
          <rect x="415" y="135" width="12" height="15" fill="#1e293b" />
          <rect x="440" y="135" width="12" height="15" fill="#1e293b" />
          <rect x="465" y="135" width="12" height="15" fill="#1e293b" />

          {/* Building 4 */}
          <rect x="600" y="80" width="110" height="220" fill="#fbbf24" />
          <rect x="620" y="100" width="12" height="15" fill="#1e293b" />
          <rect x="650" y="100" width="12" height="15" fill="#1e293b" />
          <rect x="680" y="100" width="12" height="15" fill="#1e293b" />

          {/* Building 5 */}
          <rect x="850" y="140" width="85" height="160" fill="#fbbf24" />
          <rect x="865" y="155" width="12" height="15" fill="#1e293b" />
          <rect x="890" y="155" width="12" height="15" fill="#1e293b" />
          <rect x="915" y="155" width="12" height="15" fill="#1e293b" />

          {/* Building 6 */}
          <rect x="1050" y="110" width="100" height="190" fill="#fbbf24" />
          <rect x="1065" y="125" width="12" height="15" fill="#1e293b" />
          <rect x="1090" y="125" width="12" height="15" fill="#1e293b" />
          <rect x="1115" y="125" width="12" height="15" fill="#1e293b" />
        </svg>
      </div>

      {/* Flying money animation */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`money-${i}`}
          className="absolute text-4xl"
          initial={{ x: "10%", y: "80%", opacity: 0 }}
          animate={{
            x: `${80 + Math.random() * 20}%`,
            y: `${10 + Math.random() * 30}%`,
            opacity: [0, 1, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 4 + i * 0.5,
            delay: i * 0.3,
            repeat: Infinity,
          }}
        >
          💵
        </motion.div>
      ))}

      {/* Rotating dice */}
      <motion.div
        className="absolute top-20 right-20 text-6xl"
        animate={{ rotateX: 360, rotateY: 360, rotateZ: 360 }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        🎲
      </motion.div>

      {/* Coin animations */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`coin-${i}`}
          className="absolute text-3xl"
          initial={{
            x: Math.random() * 100 + "%",
            y: Math.random() * 100 + "%",
          }}
          animate={{
            y: [0, -50, 0],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3 + i * 0.4,
            delay: i * 0.2,
            repeat: Infinity,
          }}
        >
          🪙
        </motion.div>
      ))}

      {/* Property card animations */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={`card-${i}`}
          className="absolute w-16 h-24 bg-gradient-to-br from-red-500 to-red-700 rounded-lg shadow-lg"
          style={{
            left: `${15 + i * 20}%`,
            top: `${20 + (i % 2) * 30}%`,
          }}
          animate={{
            rotateY: [0, 180, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 4 + i * 0.5,
            delay: i * 0.3,
            repeat: Infinity,
          }}
        >
          <div className="w-full h-full flex items-center justify-center text-white font-bold text-xs text-center p-2">
            Property
          </div>
        </motion.div>
      ))}

      {/* Main content */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Title */}
        <motion.div variants={itemVariants} className="text-center mb-8">
          <h1 className="text-7xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 drop-shadow-2xl mb-4">
            MONOPOLY
          </h1>
          <h2 className="text-4xl md:text-5xl font-bold text-yellow-300 drop-shadow-lg">
            BUSINESS GAME
          </h2>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-gray-300 mb-12 text-center max-w-2xl"
        >
          Experience the ultimate multiplayer business game with extraordinary animations and stunning visuals
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          <Button
            onClick={() => setLocation("/setup")}
            className="px-8 py-6 text-lg font-bold bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-slate-900 rounded-lg shadow-lg transform hover:scale-105 transition-transform"
          >
            PLAY AS GUEST
          </Button>
          <Button
            onClick={() => setLocation("/how-to-play")}
            variant="outline"
            className="px-8 py-6 text-lg font-bold border-2 border-yellow-400 text-yellow-300 hover:bg-yellow-400/10 rounded-lg shadow-lg transform hover:scale-105 transition-transform"
          >
            HOW TO PLAY
          </Button>
          <Button
            onClick={() => window.close()}
            variant="ghost"
            className="px-8 py-6 text-lg font-bold text-gray-400 hover:text-gray-200 rounded-lg shadow-lg transform hover:scale-105 transition-transform"
          >
            EXIT
          </Button>
        </motion.div>

        {/* Decorative elements */}
        <motion.div
          variants={itemVariants}
          className="flex gap-8 mt-12 text-4xl"
        >
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            🎲
          </motion.span>
          <motion.span
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            💰
          </motion.span>
          <motion.span
            animate={{ rotate: -360 }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            🎲
          </motion.span>
        </motion.div>
      </motion.div>

      {/* Glassmorphism effect overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-300/5 rounded-full blur-3xl" />
      </div>
    </div>
  );
}
