import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { BankCounter } from "@/components/BankCounter";
import { MonopolyBoard } from "@/components/MonopolyBoard";
import { Dice3DAdvanced, CompactDice } from "@/components/Dice3DAdvanced";
import { VictoryScreen } from "@/components/VictoryScreen";
import {
  GameState,
  MONOPOLY_PROPERTIES,
  type Player,
  type Property,
} from "@/lib/gameLogic";
import { soundEffects } from "@/lib/soundEffects";
import { useLocation } from "wouter";

/**
 * Improved game board with bank counter and animated board
 */
export default function GameBoardImproved() {
  const [, setLocation] = useLocation();

  // Get players from session storage or use defaults
  const getDefaultPlayers = (): Player[] => {
    const stored = sessionStorage.getItem("monopoly_players");
    if (stored) {
      return JSON.parse(stored);
    }
    // Default players if none stored
    return [
      { id: 0, name: "Player 1", token: "🚗", tokenIndex: 0, position: 0, balance: 1500, properties: [], inJail: false, jailTurns: 0, isEliminated: false },
      { id: 1, name: "Player 2", token: "🎩", tokenIndex: 1, position: 0, balance: 1500, properties: [], inJail: false, jailTurns: 0, isEliminated: false },
    ];
  };

  const players = getDefaultPlayers();

  // Initialize game state
  const initializeGame = (playersList: Player[]): GameState => ({
    players: playersList.map((p, idx) => ({
      ...p,
      id: idx,
      position: 0,
      balance: 1500,
      properties: [],
      inJail: false,
      jailTurns: 0,
      isEliminated: false,
    })),
    currentPlayerIndex: 0,
    properties: JSON.parse(JSON.stringify(MONOPOLY_PROPERTIES)),
    diceResult: null,
    gamePhase: "rolling" as const,
    lastAction: "Game started",
    transactionLog: [],
  });

  const [gameState, setGameState] = useState<GameState>(initializeGame(players));
  const [isRolling, setIsRolling] = useState(false);
  const [showPropertyDialog, setShowPropertyDialog] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [diceHistory, setDiceHistory] = useState<Array<[number, number]>>([]);
  const [showVictoryScreen, setShowVictoryScreen] = useState(false);
  const [winner, setWinner] = useState<Player | null>(null);

  const currentPlayerIndex = gameState.currentPlayerIndex;
  const currentPlayer = gameState.players[currentPlayerIndex] || gameState.players[0];

  // Check for winner
  const checkWinner = (state: GameState) => {
    const activePlayers = state.players.filter((p) => !p.isEliminated);
    if (activePlayers.length === 1) {
      setWinner(activePlayers[0]);
      setShowVictoryScreen(true);
      soundEffects.victory();
    }
  };

  // Check for winner on state changes
  useEffect(() => {
    checkWinner(gameState);
  }, [gameState.players.map((p) => p.isEliminated).join(",")]);

  // Roll dice
  const handleRollDice = async () => {
    if (isRolling || !currentPlayer) return;

    setIsRolling(true);
    soundEffects.diceRoll();

    // Simulate rolling animation
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const dice1 = Math.floor(Math.random() * 6) + 1;
    const dice2 = Math.floor(Math.random() * 6) + 1;
    const newGameState = JSON.parse(JSON.stringify(gameState)) as GameState;
    newGameState.diceResult = [dice1, dice2];

    // Move player
    const totalSteps = dice1 + dice2;
    const newPosition = (currentPlayer.position + totalSteps) % 40;
    newGameState.players[currentPlayerIndex].position = newPosition;

    // Check if landed on property
    const landedProperty = newGameState.properties[newPosition];
    if (landedProperty && landedProperty.owner === null && landedProperty.price > 0) {
      setSelectedProperty(landedProperty);
      setShowPropertyDialog(true);
    }

    setGameState(newGameState);
    setDiceHistory([...diceHistory, [dice1, dice2]]);
    setIsRolling(false);
  };

  // Handle property purchase
  const handleBuyProperty = () => {
    if (!selectedProperty) return;

    const newGameState = JSON.parse(JSON.stringify(gameState)) as GameState;
    const currentPlayer = newGameState.players[currentPlayerIndex];
    const property = newGameState.properties[selectedProperty.id];

    if (currentPlayer.balance >= property.price) {
      currentPlayer.balance -= property.price;
      currentPlayer.properties.push(property.id);
      property.owner = currentPlayerIndex;

      // Add transaction log
      newGameState.transactionLog.push({
        timestamp: Date.now(),
        type: "purchase",
        fromPlayer: currentPlayerIndex,
        toPlayer: null,
        amount: property.price,
        description: `${currentPlayer.name} purchased ${property.name}`,
      });

      soundEffects.propertyPurchase();
      setGameState(newGameState);
      setShowPropertyDialog(false);
      setSelectedProperty(null);
    }
  };

  // Skip property
  const handleSkipProperty = () => {
    setShowPropertyDialog(false);
    setSelectedProperty(null);
  };

  // Next player
  const handleNextPlayer = () => {
    const newGameState = JSON.parse(JSON.stringify(gameState)) as GameState;
    newGameState.currentPlayerIndex =
      (newGameState.currentPlayerIndex + 1) % newGameState.players.length;
    newGameState.diceResult = null;
    setGameState(newGameState);
    checkWinner(newGameState);
  };

  // Handle victory screen actions
  const handlePlayAgain = () => {
    setShowVictoryScreen(false);
    setWinner(null);
    setGameState(initializeGame(players));
    setDiceHistory([]);
  };

  const handleExit = () => {
    setLocation("/");
  };

  // Show victory screen if there's a winner
  if (showVictoryScreen && winner) {
    return (
      <VictoryScreen
        winner={winner}
        players={gameState.players}
        onPlayAgain={handlePlayAgain}
        onExit={handleExit}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-6 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500 mb-2">
            MONOPOLY BUSINESS GAME
          </h1>
          <p className="text-gray-400">
            Current Player: <span className="text-yellow-300 font-bold">{currentPlayer.name}</span>
          </p>
        </motion.div>

        {/* Main Layout: Board + Bank Counter */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          {/* Game Board - Takes 3 columns */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <MonopolyBoard gameState={gameState} isRolling={isRolling} />
          </motion.div>

          {/* Bank Counter - Takes 1 column */}
          <motion.div
            className="lg:col-span-1 h-full"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <BankCounter gameState={gameState} currentPlayerIndex={currentPlayerIndex} />
          </motion.div>
        </div>

        {/* Controls Section */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {/* Dice Panel */}
          <motion.div className="bg-slate-800/50 backdrop-blur-md border border-yellow-400/30 rounded-xl p-6">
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
                onClick={handleRollDice}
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

          {/* Dice History Panel */}
          <motion.div className="bg-slate-800/50 backdrop-blur-md border border-yellow-400/30 rounded-xl p-6">
            <h3 className="text-lg font-bold text-yellow-300 mb-4">Dice History</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {diceHistory.length > 0 ? (
                diceHistory.map((roll, idx) => (
                  <motion.div
                    key={idx}
                    className="flex items-center gap-3 bg-slate-700/50 p-3 rounded-lg"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <span className="text-gray-400 text-sm">#{diceHistory.length - idx}</span>
                    <CompactDice number={roll[0]} />
                    <span className="text-yellow-300 font-bold">+</span>
                    <CompactDice number={roll[1]} />
                    <span className="text-yellow-300 font-bold">=</span>
                    <span className="text-yellow-300 font-bold ml-auto">
                      {roll[0] + roll[1]}
                    </span>
                  </motion.div>
                ))
              ) : (
                <p className="text-gray-400 text-center py-8">No rolls yet</p>
              )}
            </div>
          </motion.div>

          {/* Current Player Info Panel */}
          <motion.div className="bg-slate-800/50 backdrop-blur-md border border-yellow-400/30 rounded-xl p-6">
            <h3 className="text-lg font-bold text-yellow-300 mb-4">Player Info</h3>
            <div className="space-y-4">
              {gameState.players.map((player, idx) => (
                <motion.div
                  key={idx}
                  className={`p-3 rounded-lg transition-all ${
                    idx === currentPlayerIndex
                      ? "bg-yellow-400/20 border border-yellow-400"
                      : "bg-slate-700/50"
                  } ${player.isEliminated ? "opacity-50" : ""}`}
                  layout
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{player.token}</span>
                      <span className="text-white font-semibold">
                        {player.name}
                        {player.isEliminated && <span className="text-red-400 text-xs ml-2">(Eliminated)</span>}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 text-yellow-300 font-bold">
                    ${player.balance.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    Position: {player.position} | Properties: {player.properties.length}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Property Purchase Dialog */}
      <Dialog open={showPropertyDialog} onOpenChange={setShowPropertyDialog}>
        <DialogContent className="bg-slate-900 border border-yellow-400/50">
          <DialogHeader>
            <DialogTitle className="text-yellow-300">
              {selectedProperty?.name}
            </DialogTitle>
          </DialogHeader>
          {selectedProperty && (
            <div className="space-y-4">
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <p className="text-gray-300 mb-2">Price: ${selectedProperty.price}</p>
                <p className="text-gray-300 mb-2">Base Rent: ${selectedProperty.baseRent}</p>
                <p className="text-gray-300">
                  Your Balance: ${currentPlayer.balance.toLocaleString()}
                </p>
              </div>
              <div className="flex gap-3">
                <Button
                  onClick={handleBuyProperty}
                  disabled={currentPlayer.balance < selectedProperty.price}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold"
                >
                  BUY
                </Button>
                <Button
                  onClick={handleSkipProperty}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold"
                >
                  SKIP
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
