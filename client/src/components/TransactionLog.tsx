import { motion } from "framer-motion";
import { GameState } from "@/lib/gameLogic";

interface TransactionLogProps {
  gameState: GameState;
  maxItems?: number;
}

/**
 * Transaction log display showing all game transactions
 */
export function TransactionLog({ gameState, maxItems = 10 }: TransactionLogProps) {
  const recentTransactions = gameState.transactionLog.slice(-maxItems).reverse();

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "payment":
        return "💸";
      case "collection":
        return "💰";
      case "purchase":
        return "🏠";
      case "rent":
        return "💵";
      default:
        return "💳";
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case "payment":
        return "text-red-400";
      case "collection":
        return "text-green-400";
      case "purchase":
        return "text-yellow-400";
      case "rent":
        return "text-orange-400";
      default:
        return "text-blue-400";
    }
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="space-y-3">
      {recentTransactions.length > 0 ? (
        recentTransactions.map((transaction, idx) => (
          <motion.div
            key={`${transaction.timestamp}-${idx}`}
            className="bg-slate-700/50 p-3 rounded-lg border border-slate-600/50 hover:border-yellow-400/30 transition-colors"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <div className="flex items-start gap-3">
              <span className="text-xl mt-1">{getTransactionIcon(transaction.type)}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-400">{formatTime(transaction.timestamp)}</p>
                <p className="text-sm text-gray-300 truncate">{transaction.description}</p>
              </div>
              <span className={`text-sm font-bold whitespace-nowrap ${getTransactionColor(transaction.type)}`}>
                ${transaction.amount.toLocaleString()}
              </span>
            </div>
          </motion.div>
        ))
      ) : (
        <p className="text-gray-400 text-center py-4 text-sm">No transactions yet</p>
      )}
    </div>
  );
}
