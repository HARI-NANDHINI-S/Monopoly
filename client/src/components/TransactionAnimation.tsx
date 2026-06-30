import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export interface Transaction {
  id: string;
  type: "payment" | "collection" | "purchase" | "rent";
  amount: number;
  description: string;
  fromPlayer?: string;
  toPlayer?: string;
  timestamp: number;
}

interface TransactionAnimationProps {
  transactions: Transaction[];
  onAnimationComplete?: (id: string) => void;
}

/**
 * Animated transaction display with floating money effects
 */
export function TransactionAnimation({
  transactions,
  onAnimationComplete,
}: TransactionAnimationProps) {
  const [visibleTransactions, setVisibleTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    // Show new transactions
    const newTransactions = transactions.filter(
      (t) => !visibleTransactions.find((vt) => vt.id === t.id)
    );

    if (newTransactions.length > 0) {
      setVisibleTransactions([...visibleTransactions, ...newTransactions]);

      // Remove after animation completes
      const timer = setTimeout(() => {
        newTransactions.forEach((t) => {
          onAnimationComplete?.(t.id);
          setVisibleTransactions((prev) => prev.filter((vt) => vt.id !== t.id));
        });
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [transactions, visibleTransactions, onAnimationComplete]);

  const getColorByType = (type: string) => {
    switch (type) {
      case "payment":
        return "from-red-400 to-red-600";
      case "collection":
        return "from-green-400 to-green-600";
      case "purchase":
        return "from-yellow-400 to-yellow-600";
      case "rent":
        return "from-orange-400 to-orange-600";
      default:
        return "from-blue-400 to-blue-600";
    }
  };

  const getIcon = (type: string) => {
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

  return (
    <div className="fixed top-20 right-6 z-50 space-y-3 pointer-events-none">
      {visibleTransactions.map((transaction, idx) => (
        <motion.div
          key={transaction.id}
          className={`bg-gradient-to-r ${getColorByType(transaction.type)} rounded-lg p-4 shadow-lg text-white max-w-xs`}
          initial={{ opacity: 0, y: -20, x: 100 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: 20, x: 100 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">{getIcon(transaction.type)}</span>
            <div className="flex-1">
              <p className="font-bold text-sm">{transaction.description}</p>
              <p className="text-xs opacity-90">${transaction.amount.toLocaleString()}</p>
            </div>
          </div>

          {/* Floating money animation */}
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.span
              key={`money-${i}`}
              className="absolute text-2xl"
              initial={{
                opacity: 1,
                x: 0,
                y: 0,
              }}
              animate={{
                opacity: 0,
                x: Math.random() * 100 - 50,
                y: -100 - Math.random() * 50,
              }}
              transition={{
                duration: 1.5,
                delay: i * 0.1,
                ease: "easeOut",
              }}
            >
              💰
            </motion.span>
          ))}
        </motion.div>
      ))}
    </div>
  );
}

/**
 * Floating money animation for board transactions
 */
export function FloatingMoney({
  amount,
  fromX,
  fromY,
  toX,
  toY,
  onComplete,
}: {
  amount: number;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  onComplete?: () => void;
}) {
  return (
    <motion.div
      className="fixed text-3xl font-bold text-yellow-300 pointer-events-none"
      initial={{ x: fromX, y: fromY, opacity: 1, scale: 1 }}
      animate={{ x: toX, y: toY, opacity: 0, scale: 0.5 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      onAnimationComplete={onComplete}
    >
      +${amount}
    </motion.div>
  );
}
