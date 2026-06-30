import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { GameState, Player, Property } from "@/lib/gameLogic";
import { TransactionLog } from "./TransactionLog";

interface BankCounterProps {
  gameState: GameState;
  currentPlayerIndex: number;
}

/**
 * Comprehensive bank counter showing money, cards, and property details
 */
export function BankCounter({ gameState, currentPlayerIndex }: BankCounterProps) {
  const currentPlayer = gameState.players[currentPlayerIndex];

  return (
    <motion.div
      className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-2 border-yellow-400/40 rounded-2xl p-6 h-full flex flex-col"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Bank Title */}
      <div className="mb-6 pb-4 border-b border-yellow-400/30">
        <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">
          BANK COUNTER
        </h2>
        <p className="text-gray-400 text-sm mt-1">Monopoly Central</p>
      </div>

      {/* Tabs Navigation */}
      <Tabs defaultValue="money" className="flex-1 flex flex-col">
        <TabsList className="grid w-full grid-cols-4 bg-slate-800/50 border border-yellow-400/20">
          <TabsTrigger value="money" className="text-xs">
            💰 Money
          </TabsTrigger>
          <TabsTrigger value="cards" className="text-xs">
            🃏 Cards
          </TabsTrigger>
          <TabsTrigger value="properties" className="text-xs">
            🏠 Property
          </TabsTrigger>
          <TabsTrigger value="log" className="text-xs">
            📋 Log
          </TabsTrigger>
        </TabsList>

        {/* Money Tab */}
        <TabsContent value="money" className="flex-1 mt-4">
          <MoneyStacks gameState={gameState} />
        </TabsContent>

        {/* Cards Tab */}
        <TabsContent value="cards" className="flex-1 mt-4">
          <CardInventory gameState={gameState} />
        </TabsContent>

        {/* Properties Tab */}
        <TabsContent value="properties" className="flex-1 mt-4">
          <PropertyTracker gameState={gameState} />
        </TabsContent>

        {/* Transaction Log Tab */}
        <TabsContent value="log" className="flex-1 mt-4">
          <TransactionLog gameState={gameState} maxItems={20} />
        </TabsContent>
      </Tabs>

      {/* Current Player Info */}
      <motion.div
        className="mt-6 pt-4 border-t border-yellow-400/30 bg-yellow-400/10 rounded-lg p-4"
        layout
      >
        <p className="text-gray-300 text-sm mb-2">Current Player:</p>
        <div className="flex items-center gap-3">
          <span className="text-3xl">{currentPlayer.token}</span>
          <div>
            <p className="text-white font-bold">{currentPlayer.name}</p>
            <p className="text-yellow-300 font-bold text-lg">
              ${currentPlayer.balance.toLocaleString()}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Money stacks display organized by denomination
 */
function MoneyStacks({ gameState }: { gameState: GameState }) {
  const denominations = [500, 100, 50, 20, 10, 5, 1];
  const totalBank = 15000; // Total money in game

  // Calculate remaining money in bank
  const totalPlayerMoney = gameState.players.reduce(
    (sum, p) => sum + p.balance,
    0
  );
  const bankMoney = totalBank - totalPlayerMoney;

  return (
    <ScrollArea className="h-full">
      <div className="space-y-4 pr-4">
        {/* Bank Money */}
        <motion.div
          className="bg-gradient-to-br from-green-900/50 to-green-800/30 border border-green-500/40 rounded-lg p-4"
          layout
        >
          <p className="text-green-300 font-bold mb-3">🏦 Bank Reserve</p>
          <p className="text-2xl font-black text-green-400">
            ${bankMoney.toLocaleString()}
          </p>
        </motion.div>

        {/* Money Stack Visualization */}
        <div className="space-y-2">
          <p className="text-yellow-300 font-bold text-sm">Denominations:</p>
          {denominations.map((denom, idx) => {
            const stackCount = Math.floor(bankMoney / denom);
            return (
              <motion.div
                key={denom}
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <div className="w-12 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded border-2 border-yellow-700 flex items-center justify-center text-xs font-bold text-yellow-900">
                  ${denom}
                </div>
                <div className="flex gap-1">
                  {[...Array(Math.min(stackCount, 10))].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-3 h-6 bg-gradient-to-r from-yellow-300 to-yellow-500 rounded-sm border border-yellow-600"
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ delay: i * 0.02 }}
                    />
                  ))}
                  {stackCount > 10 && (
                    <span className="text-xs text-yellow-300 font-bold ml-1">
                      +{stackCount - 10}
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Player Money Distribution */}
        <div className="mt-6 pt-4 border-t border-yellow-400/20">
          <p className="text-yellow-300 font-bold text-sm mb-3">
            Player Balances:
          </p>
          <div className="space-y-2">
            {gameState.players.map((player, idx) => (
              <motion.div
                key={idx}
                className="flex items-center justify-between bg-slate-700/50 rounded p-2"
                layout
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{player.token}</span>
                  <span className="text-gray-300 text-sm truncate">
                    {player.name}
                  </span>
                </div>
                <span className="text-yellow-300 font-bold">
                  ${player.balance.toLocaleString()}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </ScrollArea>
  );
}

/**
 * Card inventory display (Chance and Community Chest)
 */
function CardInventory({ gameState }: { gameState: GameState }) {
  // Track which players have "Get Out of Jail Free" cards
  const jailFreeCards = gameState.players.filter((p) =>
    p.properties.some((propId) => {
      const prop = gameState.properties[propId];
      return prop.name === "Get Out of Jail Free";
    })
  );

  return (
    <ScrollArea className="h-full">
      <div className="space-y-4 pr-4">
        {/* Chance Cards */}
        <motion.div
          className="bg-gradient-to-br from-red-900/50 to-red-800/30 border border-red-500/40 rounded-lg p-4"
          layout
        >
          <p className="text-red-300 font-bold mb-3">🎰 Chance Deck</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Cards Remaining:</span>
              <span className="text-red-400 font-bold">16</span>
            </div>
            <div className="text-xs text-gray-400">
              Advance to GO, Pay/Collect Money, Go to Jail, etc.
            </div>
          </div>
        </motion.div>

        {/* Community Chest Cards */}
        <motion.div
          className="bg-gradient-to-br from-blue-900/50 to-blue-800/30 border border-blue-500/40 rounded-lg p-4"
          layout
        >
          <p className="text-blue-300 font-bold mb-3">🎴 Community Chest</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Cards Remaining:</span>
              <span className="text-blue-400 font-bold">16</span>
            </div>
            <div className="text-xs text-gray-400">
              Bank errors, Income tax, Holiday funds, etc.
            </div>
          </div>
        </motion.div>

        {/* Get Out of Jail Free Cards */}
        <motion.div
          className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 border border-purple-500/40 rounded-lg p-4"
          layout
        >
          <p className="text-purple-300 font-bold mb-3">🔑 Jail Free Cards</p>
          {jailFreeCards.length > 0 ? (
            <div className="space-y-2">
              {jailFreeCards.map((player, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 bg-purple-900/30 rounded p-2"
                >
                  <span className="text-xl">{player.token}</span>
                  <span className="text-purple-300 text-sm">{player.name}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-sm">No cards in circulation</p>
          )}
        </motion.div>
      </div>
    </ScrollArea>
  );
}

/**
 * Property tracker showing ownership and improvements
 */
function PropertyTracker({ gameState }: { gameState: GameState }) {
  const getColorClass = (color: string): string => {
    const colorMap: { [key: string]: string } = {
      brown: "from-amber-900 to-amber-800",
      "light-blue": "from-cyan-600 to-cyan-700",
      pink: "from-pink-600 to-pink-700",
      orange: "from-orange-600 to-orange-700",
      red: "from-red-600 to-red-700",
      yellow: "from-yellow-600 to-yellow-700",
      green: "from-green-600 to-green-700",
      blue: "from-blue-600 to-blue-700",
      black: "from-gray-700 to-gray-800",
    };
    return colorMap[color] || "from-gray-600 to-gray-700";
  };

  return (
    <ScrollArea className="h-full">
      <div className="space-y-3 pr-4">
        {gameState.players.map((player, playerIdx) => {
          if (player.properties.length === 0) return null;

          return (
            <motion.div
              key={playerIdx}
              className="bg-slate-700/50 border border-yellow-400/20 rounded-lg p-3"
              layout
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{player.token}</span>
                <span className="text-white font-bold flex-1">{player.name}</span>
              </div>

              <div className="space-y-2">
                {player.properties.map((propId) => {
                  const prop = gameState.properties[propId];
                  return (
                    <motion.div
                      key={propId}
                      className={`bg-gradient-to-r ${getColorClass(
                        prop.color
                      )} rounded p-2 text-xs`}
                      layout
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-white font-bold">
                          {prop.name}
                        </span>
                        <div className="flex gap-1">
                          {prop.houses > 0 && (
                            <span className="bg-red-500 px-2 py-0.5 rounded text-white font-bold">
                              🏠 {prop.houses}
                            </span>
                          )}
                          {prop.hotels > 0 && (
                            <span className="bg-red-700 px-2 py-0.5 rounded text-white font-bold">
                              🏨 {prop.hotels}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-gray-200 mt-1">
                        Price: ${prop.price} | Rent: ${prop.baseRent}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}

        {gameState.players.every((p) => p.properties.length === 0) && (
          <div className="text-center py-8">
            <p className="text-gray-400">No properties owned yet</p>
          </div>
        )}
      </div>
    </ScrollArea>
  );
}
