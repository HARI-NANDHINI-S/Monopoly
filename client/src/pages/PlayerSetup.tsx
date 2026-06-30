import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { useState } from "react";
import { useLocation } from "wouter";

const TOKENS = ["🚗", "🎩", "🐕", "⛵", "🔧", "👢", "🛞", "🏎️"];
const TOKEN_NAMES = ["Car", "Hat", "Dog", "Ship", "Iron", "Boot", "Wheelbarrow", "Race Car"];

interface Player {
  name: string;
  token: string;
  tokenIndex: number;
}

export default function PlayerSetup() {
  const [, setLocation] = useLocation();
  const [numPlayers, setNumPlayers] = useState<number | null>(null);
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);

  const handlePlayerCount = (count: number) => {
    setNumPlayers(count);
    setPlayers(
      Array.from({ length: count }, (_, i) => ({
        name: `Player ${i + 1}`,
        token: TOKENS[i],
        tokenIndex: i,
      }))
    );
    setCurrentPlayerIndex(0);
  };

  const handlePlayerNameChange = (index: number, name: string) => {
    const updated = [...players];
    updated[index].name = name;
    setPlayers(updated);
  };

  const handleTokenSelect = (index: number, tokenIndex: number) => {
    const updated = [...players];
    updated[index].tokenIndex = tokenIndex;
    updated[index].token = TOKENS[tokenIndex];
    setPlayers(updated);
  };

  // Validation checks
  const isFormValid = (): boolean => {
    // Check if all players have names
    if (players.some((p) => !p.name.trim())) {
      return false;
    }
    // Check if all tokens are unique
    const tokenIndices = players.map((p) => p.tokenIndex);
    if (new Set(tokenIndices).size !== tokenIndices.length) {
      return false;
    }
    return true;
  };

  const getValidationError = (): string | null => {
    if (numPlayers === null) return "Select number of players";
    if (players.some((p) => !p.name.trim())) return "All players must have names";
    const tokenIndices = players.map((p) => p.tokenIndex);
    if (new Set(tokenIndices).size !== tokenIndices.length) return "Each player must have a unique token";
    return null;
  };

  const handleStartGame = () => {
    if (isFormValid()) {
      sessionStorage.setItem(
        "monopoly_players",
        JSON.stringify(
          players.map((p, idx) => ({
            id: idx,
            name: p.name,
            token: p.token,
            tokenIndex: p.tokenIndex,
            position: 0,
            balance: 1500,
            properties: [],
            inJail: false,
            jailTurns: 0,
            isEliminated: false,
          }))
        )
      );
      setLocation("/game");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-8 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500 mb-2">
            SELECT PLAYERS
          </h1>
          <p className="text-gray-400">Choose 2-8 players to start the game</p>
        </motion.div>

        {/* Player Count Selection */}
        {numPlayers === null ? (
          <motion.div
            className="bg-slate-800/50 backdrop-blur-md border border-yellow-400/30 rounded-xl p-8 mb-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h2 className="text-2xl font-bold text-yellow-300 mb-6 text-center">
              How many players?
            </h2>
            <div className="grid grid-cols-4 gap-4">
              {Array.from({ length: 7 }, (_, i) => i + 2).map((count) => (
                <motion.button
                  key={count}
                  onClick={() => handlePlayerCount(count)}
                  className="px-6 py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-slate-900 font-bold rounded-lg shadow-lg transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {count}
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : (
          <>
            {/* Player Setup */}
            <motion.div
              className="space-y-6 mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
            >
              {players.map((player, idx) => (
                <motion.div
                  key={idx}
                  className="bg-slate-800/50 backdrop-blur-md border border-yellow-400/30 rounded-xl p-6"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onClick={() => setCurrentPlayerIndex(idx)}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-4xl">{player.token}</span>
                    <div className="flex-1">
                      <label className="text-gray-300 text-sm mb-2 block">
                        Player {idx + 1} Name
                      </label>
                      <Input
                        value={player.name}
                        onChange={(e) => handlePlayerNameChange(idx, e.target.value)}
                        className="bg-slate-700 border-yellow-400/30 text-white"
                        placeholder={`Player ${idx + 1}`}
                      />
                    </div>
                  </div>

                  {/* Token Selection */}
                  <div className="mb-4">
                    <label className="text-gray-300 text-sm mb-3 block">
                      Choose Token:
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {TOKENS.map((token, tokenIdx) => {
                        const isSelected = player.tokenIndex === tokenIdx;
                        const isUsed = players.some(
                          (p, pIdx) => pIdx !== idx && p.tokenIndex === tokenIdx
                        );
                        return (
                          <motion.button
                            key={tokenIdx}
                            onClick={() => handleTokenSelect(idx, tokenIdx)}
                            disabled={isUsed}
                            className={`px-4 py-3 rounded-lg font-bold text-lg transition-all ${
                              isSelected
                                ? "bg-yellow-400 text-slate-900 border-2 border-yellow-600"
                                : isUsed
                                ? "bg-slate-600 text-gray-400 opacity-50 cursor-not-allowed"
                                : "bg-slate-700 text-white border-2 border-yellow-400/30 hover:border-yellow-400"
                            }`}
                            whileHover={!isUsed ? { scale: 1.05 } : {}}
                            whileTap={!isUsed ? { scale: 0.95 } : {}}
                          >
                            {token}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              className="flex gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Button
                onClick={() => setNumPlayers(null)}
                className="px-8 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold rounded-lg shadow-lg"
              >
                BACK
              </Button>
              <Button
                onClick={handleStartGame}
                className="px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold rounded-lg shadow-lg"
              >
                START GAME
              </Button>
            </motion.div>

            {/* Validation Error */}
            {getValidationError() && (
              <motion.p
                className="text-red-400 text-center mt-4 font-semibold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                ⚠️ {getValidationError()}
              </motion.p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
