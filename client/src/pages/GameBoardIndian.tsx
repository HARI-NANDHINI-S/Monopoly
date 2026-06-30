import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { IndianMonopolyBoard } from "@/components/IndianMonopolyBoard";
import { IndianBankCounter } from "@/components/IndianBankCounter";
import { Dice3DAdvanced } from "@/components/Dice3DAdvanced";
import { INDIAN_BOARD } from "@/lib/indianBoard";
import { useLocation } from "wouter";

/**
 * Indian Monopoly Game Board Page
 */
export default function GameBoardIndian() {
  const [, navigate] = useLocation();

  // Get players from session storage
  const playersData = sessionStorage.getItem("monopolyPlayers");
  const players = playersData ? JSON.parse(playersData) : [];

  const [gameState, setGameState] = useState({
    players: players.map((p: any, idx: number) => ({
      id: idx,
      name: p.name,
      token: p.token,
      position: 0,
      balance: 1500,
      properties: [],
      inJail: false,
      jailTurns: 0,
      eliminated: false,
    })),
    currentPlayerIndex: 0,
    bankBalance: 10000,
    diceRolled: false,
    diceValues: [0, 0],
    transactionLog: [] as Array<{
      timestamp: number;
      type: string;
      fromPlayer: number | null;
      toPlayer: number | null;
      amount: number;
      description: string;
    }>,
  });

  // Handle dice roll
  const handleDiceRoll = () => {
    const die1 = Math.floor(Math.random() * 6) + 1;
    const die2 = Math.floor(Math.random() * 6) + 1;
    const total = die1 + die2;

    setGameState((prev) => ({
      ...prev,
      diceValues: [die1, die2],
      diceRolled: true,
    }));

    // Move player
    setTimeout(() => {
      setGameState((prev) => {
        const newPlayers = [...prev.players];
        const currentPlayer = newPlayers[prev.currentPlayerIndex];
        const newPosition = (currentPlayer.position + total) % 40;

        // Check if passed GO
        if (newPosition < currentPlayer.position) {
          currentPlayer.balance += 200;
          prev.transactionLog.push({
            timestamp: Date.now(),
            type: "collection",
            fromPlayer: null,
            toPlayer: prev.currentPlayerIndex,
            amount: 200,
            description: `${currentPlayer.name} passed GO`,
          });
        }

        currentPlayer.position = newPosition;

        return {
          ...prev,
          players: newPlayers,
          diceRolled: false,
        };
      });
    }, 1500);
  };

  // Handle back to menu
  const handleBackToMenu = () => {
    sessionStorage.removeItem("monopolyPlayers");
    navigate("/");
  };

  if (players.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <motion.button
          onClick={handleBackToMenu}
          className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold rounded-lg"
          whileHover={{ scale: 1.05 }}
        >
          Back to Menu
        </motion.button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      {/* Header */}
      <motion.div
        className="mb-4 flex justify-between items-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">
          🎮 Monopoly India
        </h1>
        <motion.button
          onClick={handleBackToMenu}
          className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg"
          whileHover={{ scale: 1.05 }}
        >
          ← Back
        </motion.button>
      </motion.div>

      {/* Main Game Area */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[calc(100vh-120px)]">
        {/* Board - Takes up 3 columns */}
        <motion.div
          className="lg:col-span-3 bg-slate-800/50 rounded-xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <IndianMonopolyBoard
            players={gameState.players}
            currentPlayerIndex={gameState.currentPlayerIndex}
          />
        </motion.div>

        {/* Right Sidebar */}
        <motion.div
          className="flex flex-col gap-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          {/* Dice Section */}
          <motion.div
            className="bg-slate-800/50 rounded-xl p-4 flex flex-col items-center justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-yellow-300 font-bold mb-3">🎲 Dice</h3>
            <Dice3DAdvanced
              isRolling={gameState.diceRolled}
              dice1={gameState.diceValues[0]}
              dice2={gameState.diceValues[1]}
            />
            <motion.button
              onClick={handleDiceRoll}
              disabled={gameState.diceRolled}
              className={`mt-4 px-6 py-2 font-bold rounded-lg transition-all ${
                gameState.diceRolled
                  ? "bg-slate-600 text-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700"
              }`}
              whileHover={!gameState.diceRolled ? { scale: 1.05 } : {}}
            >
              {gameState.diceRolled ? "Rolling..." : "Roll Dice"}
            </motion.button>
          </motion.div>

          {/* Bank Counter */}
          <motion.div
            className="flex-1 bg-slate-800/50 rounded-xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <IndianBankCounter
              players={gameState.players}
              currentPlayerIndex={gameState.currentPlayerIndex}
              bankBalance={gameState.bankBalance}
              transactionLog={gameState.transactionLog}
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
