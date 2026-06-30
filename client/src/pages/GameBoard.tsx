import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Player {
  name: string;
  token: string;
  tokenIndex: number;
  position: number;
  balance: number;
  properties: number[];
  inJail: boolean;
}

interface Property {
  id: number;
  name: string;
  position: number;
  color: string;
  price: number;
  baseRent: number;
  owner: number | null;
  houses: number;
  hotels: number;
}

// Monopoly board properties
const PROPERTIES: Property[] = [
  { id: 0, name: "GO", position: 0, color: "white", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 1, name: "Mediterranean Ave", position: 1, color: "brown", price: 60, baseRent: 2, owner: null, houses: 0, hotels: 0 },
  { id: 2, name: "Community Chest", position: 2, color: "gray", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 3, name: "Baltic Ave", position: 3, color: "brown", price: 60, baseRent: 4, owner: null, houses: 0, hotels: 0 },
  { id: 4, name: "Income Tax", position: 4, color: "gray", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 5, name: "Reading Railroad", position: 5, color: "black", price: 200, baseRent: 25, owner: null, houses: 0, hotels: 0 },
  { id: 6, name: "Oriental Ave", position: 6, color: "light-blue", price: 100, baseRent: 6, owner: null, houses: 0, hotels: 0 },
  { id: 7, name: "Chance", position: 7, color: "gray", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 8, name: "Vermont Ave", position: 8, color: "light-blue", price: 100, baseRent: 6, owner: null, houses: 0, hotels: 0 },
  { id: 9, name: "Connecticut Ave", position: 9, color: "light-blue", price: 120, baseRent: 8, owner: null, houses: 0, hotels: 0 },
  { id: 10, name: "Jail", position: 10, color: "white", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 11, name: "St. Charles Pl", position: 11, color: "pink", price: 140, baseRent: 10, owner: null, houses: 0, hotels: 0 },
  { id: 12, name: "Electric Co", position: 12, color: "black", price: 150, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 13, name: "States Ave", position: 13, color: "pink", price: 140, baseRent: 10, owner: null, houses: 0, hotels: 0 },
  { id: 14, name: "Virginia Ave", position: 14, color: "pink", price: 160, baseRent: 12, owner: null, houses: 0, hotels: 0 },
  { id: 15, name: "Pennsylvania RR", position: 15, color: "black", price: 200, baseRent: 25, owner: null, houses: 0, hotels: 0 },
  { id: 16, name: "St. James Pl", position: 16, color: "orange", price: 180, baseRent: 14, owner: null, houses: 0, hotels: 0 },
  { id: 17, name: "Community Chest", position: 17, color: "gray", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 18, name: "Tennessee Ave", position: 18, color: "orange", price: 180, baseRent: 14, owner: null, houses: 0, hotels: 0 },
  { id: 19, name: "New York Ave", position: 19, color: "orange", price: 200, baseRent: 16, owner: null, houses: 0, hotels: 0 },
  { id: 20, name: "Free Parking", position: 20, color: "white", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 21, name: "Kentucky Ave", position: 21, color: "red", price: 220, baseRent: 18, owner: null, houses: 0, hotels: 0 },
  { id: 22, name: "Chance", position: 22, color: "gray", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 23, name: "Indiana Ave", position: 23, color: "red", price: 220, baseRent: 18, owner: null, houses: 0, hotels: 0 },
  { id: 24, name: "Illinois Ave", position: 24, color: "red", price: 240, baseRent: 20, owner: null, houses: 0, hotels: 0 },
  { id: 25, name: "B&O Railroad", position: 25, color: "black", price: 200, baseRent: 25, owner: null, houses: 0, hotels: 0 },
  { id: 26, name: "Atlantic Ave", position: 26, color: "yellow", price: 260, baseRent: 22, owner: null, houses: 0, hotels: 0 },
  { id: 27, name: "Ventnor Ave", position: 27, color: "yellow", price: 260, baseRent: 22, owner: null, houses: 0, hotels: 0 },
  { id: 28, name: "Water Works", position: 28, color: "black", price: 150, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 29, name: "Marvin Gardens", position: 29, color: "yellow", price: 280, baseRent: 24, owner: null, houses: 0, hotels: 0 },
  { id: 30, name: "Go To Jail", position: 30, color: "white", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 31, name: "Pacific Ave", position: 31, color: "green", price: 300, baseRent: 26, owner: null, houses: 0, hotels: 0 },
  { id: 32, name: "North Carolina Ave", position: 32, color: "green", price: 300, baseRent: 26, owner: null, houses: 0, hotels: 0 },
  { id: 33, name: "Community Chest", position: 33, color: "gray", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 34, name: "Pennsylvania Ave", position: 34, color: "green", price: 320, baseRent: 28, owner: null, houses: 0, hotels: 0 },
  { id: 35, name: "Short Line", position: 35, color: "black", price: 200, baseRent: 25, owner: null, houses: 0, hotels: 0 },
  { id: 36, name: "Chance", position: 36, color: "gray", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 37, name: "Park Place", position: 37, color: "blue", price: 350, baseRent: 35, owner: null, houses: 0, hotels: 0 },
  { id: 38, name: "Luxury Tax", position: 38, color: "gray", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 39, name: "Boardwalk", position: 39, color: "blue", price: 400, baseRent: 50, owner: null, houses: 0, hotels: 0 },
];

const getColorClass = (color: string): string => {
  const colorMap: { [key: string]: string } = {
    brown: "bg-amber-900",
    "light-blue": "bg-cyan-300",
    pink: "bg-pink-400",
    orange: "bg-orange-500",
    red: "bg-red-500",
    yellow: "bg-yellow-400",
    green: "bg-green-500",
    blue: "bg-blue-600",
    black: "bg-gray-800",
    white: "bg-white",
    gray: "bg-gray-400",
  };
  return colorMap[color] || "bg-gray-500";
};

export default function GameBoard() {
  const [, setLocation] = useLocation();
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [diceResult, setDiceResult] = useState<[number, number] | null>(null);
  const [isRolling, setIsRolling] = useState(false);

  useEffect(() => {
    const savedPlayers = localStorage.getItem("monopolyPlayers");
    if (savedPlayers) {
      const parsedPlayers = JSON.parse(savedPlayers);
      const initializedPlayers: Player[] = parsedPlayers.map(
        (p: any, idx: number) => ({
          ...p,
          position: 0,
          balance: 1500,
          properties: [],
          inJail: false,
        })
      );
      setPlayers(initializedPlayers);
    } else {
      setLocation("/");
    }
  }, [setLocation]);

  const rollDice = () => {
    if (isRolling) return;
    setIsRolling(true);
    
    // Animate dice rolling
    let rollCount = 0;
    const rollInterval = setInterval(() => {
      setDiceResult([
        Math.floor(Math.random() * 6) + 1,
        Math.floor(Math.random() * 6) + 1,
      ]);
      rollCount++;
      if (rollCount > 10) {
        clearInterval(rollInterval);
        const dice1 = Math.floor(Math.random() * 6) + 1;
        const dice2 = Math.floor(Math.random() * 6) + 1;
        setDiceResult([dice1, dice2]);
        setIsRolling(false);
        
        // Move player
        movePlayer(dice1 + dice2);
      }
    }, 50);
  };

  const movePlayer = (steps: number) => {
    const updatedPlayers = [...players];
    const currentPlayer = updatedPlayers[currentPlayerIndex];
    currentPlayer.position = (currentPlayer.position + steps) % 40;
    
    // Collect $200 for passing GO
    if (currentPlayer.position < steps) {
      currentPlayer.balance += 200;
    }
    
    setPlayers(updatedPlayers);
  };

  if (players.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="text-white text-2xl">Loading game...</div>
      </div>
    );
  }

  const currentPlayer = players[currentPlayerIndex];

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden p-4">
      {/* Game container */}
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">
            MONOPOLY GAME
          </h1>
          <Button
            onClick={() => setLocation("/")}
            variant="ghost"
            className="text-gray-400 hover:text-gray-200"
          >
            Exit Game
          </Button>
        </div>

        {/* Main game layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Game Board */}
          <div className="lg:col-span-2 flex justify-center">
            <div className="relative w-full max-w-xl aspect-square bg-gradient-to-br from-green-700 to-green-800 rounded-lg border-4 border-yellow-400 shadow-2xl p-4">
              {/* Board squares - simplified grid layout */}
              <div className="absolute inset-0 p-4">
                {/* Top row (properties 39-30) */}
                <div className="absolute top-0 left-0 right-0 h-20 flex flex-row-reverse gap-1 p-2">
                  {PROPERTIES.slice(30, 40)
                    .reverse()
                    .map((prop) => (
                      <div
                        key={prop.id}
                        className={`flex-1 ${getColorClass(prop.color)} rounded border border-gray-800 p-1 flex items-center justify-center text-xs font-bold text-center overflow-hidden`}
                      >
                        {prop.name.split(" ")[0]}
                      </div>
                    ))}
                </div>

                {/* Bottom row (properties 0-10) */}
                <div className="absolute bottom-0 left-0 right-0 h-20 flex gap-1 p-2">
                  {PROPERTIES.slice(0, 10).map((prop) => (
                    <div
                      key={prop.id}
                      className={`flex-1 ${getColorClass(prop.color)} rounded border border-gray-800 p-1 flex items-center justify-center text-xs font-bold text-center overflow-hidden`}
                    >
                      {prop.name.split(" ")[0]}
                    </div>
                  ))}
                </div>

                {/* Left column (properties 10-20) */}
                <div className="absolute left-0 top-20 bottom-20 w-20 flex flex-col-reverse gap-1 p-2">
                  {PROPERTIES.slice(10, 20)
                    .reverse()
                    .map((prop) => (
                      <div
                        key={prop.id}
                        className={`flex-1 ${getColorClass(prop.color)} rounded border border-gray-800 p-1 flex items-center justify-center text-xs font-bold text-center overflow-hidden`}
                      >
                        {prop.name.split(" ")[0]}
                      </div>
                    ))}
                </div>

                {/* Right column (properties 20-30) */}
                <div className="absolute right-0 top-20 bottom-20 w-20 flex flex-col gap-1 p-2">
                  {PROPERTIES.slice(20, 30).map((prop) => (
                    <div
                      key={prop.id}
                      className={`flex-1 ${getColorClass(prop.color)} rounded border border-gray-800 p-1 flex items-center justify-center text-xs font-bold text-center overflow-hidden`}
                    >
                      {prop.name.split(" ")[0]}
                    </div>
                  ))}
                </div>

                {/* Center - Free Parking */}
                <div className="absolute inset-20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🅿️</div>
                    <div className="text-white font-bold text-sm">Free Parking</div>
                  </div>
                </div>

                {/* Player tokens */}
                {players.map((player, idx) => {
                  const prop = PROPERTIES[player.position];
                  return (
                    <motion.div
                      key={idx}
                      className="absolute text-2xl"
                      animate={{
                        opacity: idx === currentPlayerIndex ? 1 : 0.6,
                      }}
                      style={{
                        left: `${20 + (idx * 8)}%`,
                        top: `${20 + (idx * 8)}%`,
                      }}
                    >
                      {player.token}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right panel - Player info and controls */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current player info */}
            <motion.div
              className="bg-slate-800/50 backdrop-blur-md border border-yellow-400/30 rounded-xl p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-2xl font-bold text-yellow-300 mb-4">
                Current Player
              </h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{currentPlayer.token}</span>
                  <div>
                    <p className="text-white font-bold">{currentPlayer.name}</p>
                    <p className="text-yellow-300 font-bold">
                      ${currentPlayer.balance}
                    </p>
                  </div>
                </div>
                <p className="text-gray-400">
                  Position: {PROPERTIES[currentPlayer.position].name}
                </p>
              </div>
            </motion.div>

            {/* Dice and roll */}
            <motion.div
              className="bg-slate-800/50 backdrop-blur-md border border-yellow-400/30 rounded-xl p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-2xl font-bold text-yellow-300 mb-4">Dice</h2>
              <div className="flex gap-4 mb-4">
                {diceResult ? (
                  <>
                    <motion.div
                      className="w-16 h-16 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-lg flex items-center justify-center text-3xl font-bold text-slate-900 shadow-lg"
                      animate={{ rotate: isRolling ? 360 : 0 }}
                    >
                      {diceResult[0]}
                    </motion.div>
                    <motion.div
                      className="w-16 h-16 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-lg flex items-center justify-center text-3xl font-bold text-slate-900 shadow-lg"
                      animate={{ rotate: isRolling ? -360 : 0 }}
                    >
                      {diceResult[1]}
                    </motion.div>
                  </>
                ) : (
                  <p className="text-gray-400">Roll the dice to start</p>
                )}
              </div>
              <Button
                onClick={rollDice}
                disabled={isRolling}
                className="w-full px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-slate-900 font-bold rounded-lg shadow-lg"
              >
                {isRolling ? "Rolling..." : "ROLL DICE"}
              </Button>
            </motion.div>

            {/* Players list */}
            <motion.div
              className="bg-slate-800/50 backdrop-blur-md border border-yellow-400/30 rounded-xl p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-2xl font-bold text-yellow-300 mb-4">Players</h2>
              <div className="space-y-2">
                {players.map((player, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg ${
                      idx === currentPlayerIndex
                        ? "bg-yellow-400/20 border border-yellow-400"
                        : "bg-slate-700/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{player.token}</span>
                        <span className="text-white font-semibold">
                          {player.name}
                        </span>
                      </div>
                      <span className="text-yellow-300 font-bold">
                        ${player.balance}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Glassmorphism effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-300/5 rounded-full blur-3xl" />
      </div>
    </div>
  );
}
