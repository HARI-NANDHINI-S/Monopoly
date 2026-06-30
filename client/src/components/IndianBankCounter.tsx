import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { INDIAN_BOARD, getPropertiesByColor, getPlayerProperties } from "@/lib/indianBoard";
import { PropertyCard } from "./IndianMonopolyBoard";

interface IndianBankCounterProps {
  players: Array<{
    id: number;
    name: string;
    token: string;
    balance: number;
    properties: number[];
  }>;
  currentPlayerIndex: number;
  bankBalance: number;
  transactionLog: Array<{
    timestamp: number;
    type: string;
    fromPlayer: number | null;
    toPlayer: number | null;
    amount: number;
    description: string;
  }>;
}

/**
 * Enhanced bank counter with Indian properties
 */
export function IndianBankCounter({
  players,
  currentPlayerIndex,
  bankBalance,
  transactionLog,
}: IndianBankCounterProps) {
  const [activeTab, setActiveTab] = useState<"money" | "properties" | "transactions">("money");
  const [selectedPlayerIndex, setSelectedPlayerIndex] = useState(currentPlayerIndex);

  const selectedPlayer = players[selectedPlayerIndex];
  const playerProperties = selectedPlayer ? getPlayerProperties(selectedPlayer.properties) : [];

  // Group properties by color
  const groupedProperties = selectedPlayer
    ? Array.from(
        new Set(playerProperties.map((p) => p.color))
      ).map((color) => ({
        color,
        properties: playerProperties.filter((p) => p.color === color),
      }))
    : [];

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl p-4 flex flex-col">
      {/* Header */}
      <motion.div
        className="mb-4"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500 mb-2">
          🏦 Bank Counter
        </h2>

        {/* Player selector */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {players.map((player, idx) => (
            <motion.button
              key={player.id}
              onClick={() => setSelectedPlayerIndex(idx)}
              className={`px-3 py-1 rounded-lg font-bold text-sm whitespace-nowrap transition-all ${
                selectedPlayerIndex === idx
                  ? "bg-gradient-to-r from-yellow-400 to-yellow-600 text-black"
                  : "bg-slate-700 text-gray-300 hover:bg-slate-600"
              }`}
              whileHover={{ scale: 1.05 }}
            >
              {player.token || "🎲"} {player.name}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4 border-b border-slate-600">
        {[
          { id: "money", label: "💰 Money", icon: "💵" },
          { id: "properties", label: "🏘️ Properties", icon: "🏠" },
          { id: "transactions", label: "📋 Transactions", icon: "📝" },
        ].map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`px-4 py-2 font-bold text-sm transition-all ${
              activeTab === tab.id
                ? "text-yellow-400 border-b-2 border-yellow-400"
                : "text-gray-400 hover:text-gray-300"
            }`}
            whileHover={{ scale: 1.05 }}
          >
            {tab.icon} {tab.label}
          </motion.button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {/* Money Tab */}
          {activeTab === "money" && (
            <motion.div
              key="money"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {/* Bank Balance */}
              <motion.div
                className="bg-gradient-to-r from-green-900/30 to-green-800/30 border border-green-500/40 rounded-lg p-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <p className="text-green-300 text-sm mb-1">Bank Balance</p>
                <p className="text-3xl font-black text-green-400">
                  ${bankBalance.toLocaleString()}
                </p>
              </motion.div>

              {/* Player Balance */}
              {selectedPlayer && (
                <motion.div
                  className="bg-gradient-to-r from-blue-900/30 to-blue-800/30 border border-blue-500/40 rounded-lg p-4"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <p className="text-blue-300 text-sm mb-1">{selectedPlayer.name}'s Balance</p>
                  <p className="text-3xl font-black text-blue-400">
                    ${selectedPlayer.balance.toLocaleString()}
                  </p>
                </motion.div>
              )}

              {/* Money Stacks Visualization */}
              <motion.div
                className="bg-slate-700/50 rounded-lg p-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <p className="text-gray-300 text-sm mb-3 font-bold">Money Stacks</p>
                <div className="space-y-2">
                  {[
                    { value: 500, emoji: "💜", label: "$500" },
                    { value: 100, emoji: "🟣", label: "$100" },
                    { value: 50, emoji: "🔴", label: "$50" },
                    { value: 20, emoji: "🟡", label: "$20" },
                    { value: 10, emoji: "🟢", label: "$10" },
                    { value: 5, emoji: "🔵", label: "$5" },
                    { value: 1, emoji: "⚪", label: "$1" },
                  ].map((stack) => (
                    <div key={stack.value} className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">{stack.emoji} {stack.label}</span>
                      <span className="text-yellow-300 font-bold">
                        {Math.floor((selectedPlayer?.balance || 0) / stack.value) % 10}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* Properties Tab */}
          {activeTab === "properties" && (
            <motion.div
              key="properties"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {selectedPlayer && playerProperties.length > 0 ? (
                groupedProperties.map((group) => (
                  <motion.div
                    key={group.color}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <p className="text-gray-400 text-sm font-bold mb-2 capitalize">
                      {group.color} Properties
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {group.properties.map((prop) => (
                        <PropertyCard
                          key={prop.id}
                          property={prop}
                          ownerName={selectedPlayer.name}
                          isOwned={true}
                        />
                      ))}
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div
                  className="text-center py-8 text-gray-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <p className="text-lg">No properties owned</p>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Transactions Tab */}
          {activeTab === "transactions" && (
            <motion.div
              key="transactions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-2"
            >
              {transactionLog.length > 0 ? (
                transactionLog.slice().reverse().map((transaction, idx) => (
                  <motion.div
                    key={idx}
                    className="bg-slate-700/50 rounded-lg p-3 text-sm"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-gray-300 font-bold">{transaction.description}</p>
                        <p className="text-gray-500 text-xs mt-1">
                          {new Date(transaction.timestamp).toLocaleTimeString()}
                        </p>
                      </div>
                      <div
                        className={`font-bold ${
                          transaction.type === "collection" || transaction.type === "rent"
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      >
                        {transaction.type === "collection" || transaction.type === "rent"
                          ? "+"
                          : "-"}
                        ${transaction.amount.toLocaleString()}
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div
                  className="text-center py-8 text-gray-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <p className="text-lg">No transactions yet</p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
