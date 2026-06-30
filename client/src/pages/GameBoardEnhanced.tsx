import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import {
  MONOPOLY_PROPERTIES,
  CHANCE_CARDS,
  COMMUNITY_CHEST_CARDS,
  movePlayer,
  purchaseProperty,
  payRent,
  sendToJail,
  buildHouse,
  buildHotel,
  checkGameOver,
  getWinner,
  calculateWealth,
  type GameState,
  type Player,
  type Property,
  type Transaction,
} from "@/lib/gameLogic";
import { soundEffects } from "@/lib/soundEffects";
import { Dice3DAdvanced, CompactDice } from "@/components/Dice3DAdvanced";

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

export default function GameBoardEnhanced() {
  const [, setLocation] = useLocation();
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [showPropertyDialog, setShowPropertyDialog] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [showVictoryScreen, setShowVictoryScreen] = useState(false);
  const [winner, setWinner] = useState<Player | null>(null);
  const [floatingTransactions, setFloatingTransactions] = useState<
    Array<{ id: string; amount: number; x: number; y: number }>
  >([]);

  // Initialize game state
  useEffect(() => {
    const savedPlayers = localStorage.getItem("monopolyPlayers");
    if (savedPlayers) {
      const parsedPlayers = JSON.parse(savedPlayers);
      const initializedPlayers: Player[] = parsedPlayers.map(
        (p: any, idx: number) => ({
          ...p,
          id: idx,
          position: 0,
          balance: 1500,
          properties: [],
          inJail: false,
          jailTurns: 0,
          isEliminated: false,
        })
      );

      const initialState: GameState = {
        players: initializedPlayers,
        currentPlayerIndex: 0,
        properties: JSON.parse(JSON.stringify(MONOPOLY_PROPERTIES)),
        diceResult: null,
        gamePhase: "rolling",
        lastAction: "Game started",
        transactionLog: [],
      };

      setGameState(initialState);
    } else {
      setLocation("/");
    }
  }, [setLocation]);

  const rollDice = () => {
    if (!gameState || isRolling) return;

    soundEffects.diceRoll();
    setIsRolling(true);
    let rollCount = 0;

    const rollInterval = setInterval(() => {
      setGameState((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          diceResult: [
            Math.floor(Math.random() * 6) + 1,
            Math.floor(Math.random() * 6) + 1,
          ],
        };
      });

      rollCount++;
      if (rollCount > 15) {
        clearInterval(rollInterval);
        const dice1 = Math.floor(Math.random() * 6) + 1;
        const dice2 = Math.floor(Math.random() * 6) + 1;

        setGameState((prev) => {
          if (!prev) return prev;

          const { newState, passedGO } = movePlayer(prev, dice1 + dice2);
          const currentPlayer = newState.players[newState.currentPlayerIndex];
          const landedProperty = newState.properties[currentPlayer.position];

          // Check if landed on property
          if (landedProperty.price > 0 && landedProperty.owner === null) {
            setSelectedProperty(landedProperty);
            setShowPropertyDialog(true);
          } else if (
            landedProperty.price > 0 &&
            landedProperty.owner !== newState.currentPlayerIndex
          ) {
            // Pay rent
            payRent(newState, currentPlayer.position, dice1 + dice2);
          }

          // Check for jail
          if (currentPlayer.position === 30) {
            sendToJail(newState);
          }

          // Check for cards
          if (landedProperty.name === "Chance") {
            const card = CHANCE_CARDS[Math.floor(Math.random() * CHANCE_CARDS.length)];
            newState.lastAction = `${currentPlayer.name} drew Chance: ${card.text}`;
          } else if (landedProperty.name === "Community Chest") {
            const card = COMMUNITY_CHEST_CARDS[Math.floor(Math.random() * COMMUNITY_CHEST_CARDS.length)];
            newState.lastAction = `${currentPlayer.name} drew Community Chest: ${card.text}`;
          }

          // Check for game over
          if (checkGameOver(newState)) {
            const gameWinner = getWinner(newState);
            setWinner(gameWinner);
            setShowVictoryScreen(true);
          }

          setIsRolling(false);
          return newState;
        });
      }
    }, 50);
  };

  const handleBuyProperty = () => {
    if (!gameState || !selectedProperty) return;

    soundEffects.propertyPurchase();
    const newState = purchaseProperty(gameState, selectedProperty.id);
    setGameState(newState);
    setShowPropertyDialog(false);

    // Animate transaction
    const transactionId = `${Date.now()}-${Math.random()}`;
    setFloatingTransactions((prev) => [
      ...prev,
      {
        id: transactionId,
        amount: selectedProperty.price,
        x: Math.random() * 80 + 10,
        y: Math.random() * 60 + 20,
      },
    ]);

    setTimeout(() => {
      setFloatingTransactions((prev) =>
        prev.filter((t) => t.id !== transactionId)
      );
    }, 2000);
  };

  const handleNextPlayer = () => {
    if (!gameState) return;

    const newState = { ...gameState };
    newState.currentPlayerIndex =
      (newState.currentPlayerIndex + 1) % newState.players.length;
    newState.diceResult = null;
    newState.gamePhase = "rolling";

    setGameState(newState);
  };

  if (!gameState) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="text-white text-2xl">Loading game...</div>
      </div>
    );
  }

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden p-4">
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
          <div className="relative w-full max-w-2xl aspect-square bg-gradient-to-br from-green-700 to-green-800 rounded-lg border-4 border-yellow-400 shadow-2xl p-4">
            {/* Simplified board grid */}
            <div className="absolute inset-0 p-4">
              {/* Top row */}
              <div className="absolute top-0 left-0 right-0 h-20 flex flex-row-reverse gap-1 p-2">
                {gameState.properties
                  .slice(30, 40)
                  .reverse()
                  .map((prop) => (
                    <div
                      key={prop.id}
                      className={`flex-1 ${getColorClass(prop.color)} rounded border-2 border-gray-800 p-1 flex flex-col items-center justify-center text-xs font-bold text-center overflow-hidden relative`}
                    >
                      <span className="truncate">{prop.name.split(" ")[0]}</span>
                      {prop.owner !== null && (
                        <div className="absolute top-1 right-1 w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                  ))}
              </div>

              {/* Bottom row */}
              <div className="absolute bottom-0 left-0 right-0 h-20 flex gap-1 p-2">
                {gameState.properties.slice(0, 10).map((prop) => (
                  <div
                    key={prop.id}
                    className={`flex-1 ${getColorClass(prop.color)} rounded border-2 border-gray-800 p-1 flex flex-col items-center justify-center text-xs font-bold text-center overflow-hidden relative`}
                  >
                    <span className="truncate">{prop.name.split(" ")[0]}</span>
                    {prop.owner !== null && (
                      <div className="absolute top-1 right-1 w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                ))}
              </div>

              {/* Left column */}
              <div className="absolute left-0 top-20 bottom-20 w-20 flex flex-col-reverse gap-1 p-2">
                {gameState.properties
                  .slice(10, 20)
                  .reverse()
                  .map((prop) => (
                    <div
                      key={prop.id}
                      className={`flex-1 ${getColorClass(prop.color)} rounded border-2 border-gray-800 p-1 flex items-center justify-center text-xs font-bold text-center overflow-hidden relative`}
                    >
                      <span className="truncate">{prop.name.split(" ")[0]}</span>
                      {prop.owner !== null && (
                        <div className="absolute top-1 right-1 w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                  ))}
              </div>

              {/* Right column */}
              <div className="absolute right-0 top-20 bottom-20 w-20 flex flex-col gap-1 p-2">
                {gameState.properties.slice(20, 30).map((prop) => (
                  <div
                    key={prop.id}
                    className={`flex-1 ${getColorClass(prop.color)} rounded border-2 border-gray-800 p-1 flex items-center justify-center text-xs font-bold text-center overflow-hidden relative`}
                  >
                    <span className="truncate">{prop.name.split(" ")[0]}</span>
                    {prop.owner !== null && (
                      <div className="absolute top-1 right-1 w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                ))}
              </div>

              {/* Center - Free Parking */}
              <div className="absolute inset-20 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-2">🅿️</div>
                  <div className="text-white font-bold text-sm">Free Parking</div>
                </div>
              </div>

              {/* Player tokens with glow */}
              {gameState.players.map((player, idx) => {
                const isCurrentPlayer = idx === gameState.currentPlayerIndex;
                return (
                  <motion.div
                    key={idx}
                    className={`absolute text-3xl ${
                      isCurrentPlayer
                        ? "filter drop-shadow-lg"
                        : "opacity-70"
                    }`}
                    animate={{
                      scale: isCurrentPlayer ? 1.2 : 1,
                      filter: isCurrentPlayer
                        ? "drop-shadow(0 0 20px rgba(250, 204, 21, 0.8))"
                        : "drop-shadow(0 0 0px rgba(0, 0, 0, 0))",
                    }}
                    transition={{ duration: 0.3 }}
                    style={{
                      left: `${20 + (idx * 8) % 60}%`,
                      top: `${20 + Math.floor(idx / 3) * 15}%`,
                    }}
                  >
                    {player.token}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right panel - Controls and Info */}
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
                <span className="text-5xl">{currentPlayer.token}</span>
                <div>
                  <p className="text-white font-bold text-lg">
                    {currentPlayer.name}
                  </p>
                  <p className="text-yellow-300 font-bold text-xl">
                    ${currentPlayer.balance}
                  </p>
                </div>
              </div>
              <p className="text-gray-400">
                Position: {gameState.properties[currentPlayer.position].name}
              </p>
              <p className="text-gray-400">
                Properties: {currentPlayer.properties.length}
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
            <div className="mb-4">
              {gameState.diceResult ? (
                <>
                  <Dice3DAdvanced
                    dice1={gameState.diceResult[0]}
                    dice2={gameState.diceResult[1]}
                    isRolling={isRolling}
                  />
                  <div className="flex items-center justify-center mt-4">
                    <p className="text-yellow-300 font-bold text-2xl">
                      Total: {gameState.diceResult[0] + gameState.diceResult[1]}
                    </p>
                  </div>
                </>
              ) : (
                <p className="text-gray-400 text-center py-20">Roll the dice to start</p>
              )}
            </div>
            <div className="flex gap-2">
              <Button
                onClick={rollDice}
                disabled={isRolling}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-slate-900 font-bold rounded-lg shadow-lg"
              >
                {isRolling ? "Rolling..." : "ROLL DICE"}
              </Button>
              {gameState.diceResult && !isRolling && (
                <Button
                  onClick={handleNextPlayer}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold rounded-lg shadow-lg"
                >
                  Next Player
                </Button>
              )}
            </div>
          </motion.div>

          {/* Dice History */}
          <motion.div
            className="bg-slate-800/50 backdrop-blur-md border border-yellow-400/30 rounded-xl p-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h3 className="text-lg font-bold text-yellow-300 mb-3">Last Roll</h3>
            {gameState.diceResult ? (
              <div className="flex gap-4 items-center justify-center">
                <CompactDice number={gameState.diceResult[0]} />
                <span className="text-yellow-300 font-bold">+</span>
                <CompactDice number={gameState.diceResult[1]} />
                <span className="text-yellow-300 font-bold">=</span>
                <span className="text-yellow-300 font-bold text-lg">
                  {gameState.diceResult[0] + gameState.diceResult[1]}
                </span>
              </div>
            ) : (
              <p className="text-gray-400 text-center">No rolls yet</p>
            )}
          </motion.div>

          {/* Players list */}
          <motion.div
            className="bg-slate-800/50 backdrop-blur-md border border-yellow-400/30 rounded-xl p-6 max-h-48 overflow-y-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-2xl font-bold text-yellow-300 mb-4">Players</h2>
            <div className="space-y-2">
              {gameState.players.map((player, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-lg transition-all ${
                    idx === gameState.currentPlayerIndex
                      ? "bg-yellow-400/20 border border-yellow-400"
                      : "bg-slate-700/50"
                  } ${player.isEliminated ? "opacity-50 line-through" : ""}`}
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

          {/* Last action */}
          <motion.div
            className="bg-slate-800/50 backdrop-blur-md border border-yellow-400/30 rounded-xl p-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-gray-300 text-sm">{gameState.lastAction}</p>
          </motion.div>
        </div>
      </div>

      {/* Property purchase dialog */}
      <Dialog open={showPropertyDialog} onOpenChange={setShowPropertyDialog}>
        <DialogContent className="bg-slate-800 border border-yellow-400/30">
          <DialogHeader>
            <DialogTitle className="text-yellow-300">
              {selectedProperty?.name}
            </DialogTitle>
          </DialogHeader>
          {selectedProperty && (
            <div className="space-y-4">
              <div className={`${getColorClass(selectedProperty.color)} p-4 rounded-lg`}>
                <p className="text-white font-bold">Price: ${selectedProperty.price}</p>
                <p className="text-white font-bold">Base Rent: ${selectedProperty.baseRent}</p>
              </div>
              <div className="flex gap-4">
                <Button
                  onClick={handleBuyProperty}
                  disabled={currentPlayer.balance < selectedProperty.price}
                  className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold"
                >
                  BUY
                </Button>
                <Button
                  onClick={() => {
                    setShowPropertyDialog(false);
                    handleNextPlayer();
                  }}
                  variant="outline"
                  className="flex-1 border-yellow-400 text-yellow-300"
                >
                  SKIP
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Floating transactions */}
      <AnimatePresence>
        {floatingTransactions.map((transaction) => (
          <motion.div
            key={transaction.id}
            className="fixed text-2xl font-bold text-yellow-400"
            initial={{ x: `${transaction.x}%`, y: `${transaction.y}%`, opacity: 1 }}
            animate={{ y: `${transaction.y - 50}%`, opacity: 0 }}
            transition={{ duration: 2 }}
            exit={{ opacity: 0 }}
          >
            -${transaction.amount}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Victory screen */}
      <AnimatePresence>
        {showVictoryScreen && winner && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onAnimationComplete={() => soundEffects.victory()}
          >
            <motion.div
              className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl p-12 text-center max-w-2xl"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <motion.div
                className="text-8xl mb-6"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🏆
              </motion.div>
              <h1 className="text-5xl font-black text-slate-900 mb-4">
                {winner.name} WINS!
              </h1>
              <p className="text-2xl text-slate-800 mb-8">
                Total Wealth: ${calculateWealth(winner, gameState.properties)}
              </p>
              <div className="flex gap-4">
                <Button
                  onClick={() => setLocation("/")}
                  className="flex-1 px-8 py-4 bg-gradient-to-r from-slate-900 to-slate-800 hover:from-slate-800 hover:to-slate-700 text-yellow-400 font-bold rounded-lg text-lg"
                >
                  PLAY AGAIN
                </Button>
                <Button
                  onClick={() => setLocation("/")}
                  variant="outline"
                  className="flex-1 px-8 py-4 border-2 border-slate-900 text-slate-900 font-bold rounded-lg text-lg"
                >
                  EXIT
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Glassmorphism effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-300/5 rounded-full blur-3xl" />
      </div>
    </div>
  );
}
