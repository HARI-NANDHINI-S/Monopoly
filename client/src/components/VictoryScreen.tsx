import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

interface VictoryScreenProps {
  winner: {
    name: string;
    token: string;
    balance: number;
  };
  players: Array<{
    name: string;
    token: string;
    balance: number;
  }>;
  onPlayAgain: () => void;
  onExit: () => void;
}

/**
 * Victory screen with fireworks and confetti animations
 */
export function VictoryScreen({
  winner,
  players,
  onPlayAgain,
  onExit,
}: VictoryScreenProps) {
  const [confetti, setConfetti] = useState<Array<{ id: number; left: number; delay: number }>>([]);

  useEffect(() => {
    // Generate confetti pieces
    const pieces = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
    }));
    setConfetti(pieces);
  }, []);

  const sortedPlayers = [...players].sort((a, b) => b.balance - a.balance);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center z-50 overflow-hidden">
      {/* Confetti */}
      {confetti.map((piece) => (
        <motion.div
          key={piece.id}
          className="fixed w-2 h-2 bg-yellow-400 rounded-full"
          style={{ left: `${piece.left}%`, top: "-10px" }}
          animate={{ y: window.innerHeight + 20, opacity: [1, 1, 0] }}
          transition={{
            duration: 3 + Math.random() * 2,
            delay: piece.delay,
            ease: "easeIn",
          }}
        />
      ))}

      {/* Fireworks */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={`firework-${i}`}
          className="fixed w-3 h-3 bg-red-400 rounded-full"
          style={{
            left: "50%",
            top: "30%",
            marginLeft: "-6px",
            marginTop: "-6px",
          }}
          animate={{
            x: Math.cos((i / 8) * Math.PI * 2) * 200,
            y: Math.sin((i / 8) * Math.PI * 2) * 200,
            opacity: [1, 0],
          }}
          transition={{
            duration: 1.5,
            delay: i * 0.1,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Victory Content */}
      <motion.div
        className="relative z-10 text-center"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Trophy */}
        <motion.div
          className="text-9xl mb-6"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🏆
        </motion.div>

        {/* Winner Name */}
        <motion.h1
          className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500 mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {winner.name} Wins!
        </motion.h1>

        {/* Winner Token */}
        <motion.div
          className="text-8xl mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
        >
          {winner.token}
        </motion.div>

        {/* Winner Balance */}
        <motion.p
          className="text-3xl text-yellow-300 font-bold mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          Final Balance: ${winner.balance.toLocaleString()}
        </motion.p>

        {/* Leaderboard */}
        <motion.div
          className="bg-slate-800/50 backdrop-blur-md border border-yellow-400/30 rounded-xl p-8 mb-8 max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <h2 className="text-2xl font-bold text-yellow-300 mb-4">Final Rankings</h2>
          <div className="space-y-3">
            {sortedPlayers.map((player, idx) => (
              <motion.div
                key={idx}
                className={`flex items-center justify-between p-3 rounded-lg ${
                  idx === 0
                    ? "bg-yellow-400/20 border border-yellow-400"
                    : "bg-slate-700/50"
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 + idx * 0.1 }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{player.token}</span>
                  <span className="text-white font-semibold">{player.name}</span>
                </div>
                <span className="text-yellow-300 font-bold">
                  ${player.balance.toLocaleString()}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div
          className="flex gap-4 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <Button
            onClick={onPlayAgain}
            className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-slate-900 font-bold text-lg rounded-lg shadow-lg"
          >
            PLAY AGAIN
          </Button>
          <Button
            onClick={onExit}
            className="px-8 py-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold text-lg rounded-lg shadow-lg"
          >
            EXIT
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
