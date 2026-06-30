import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export interface Card {
  id: string;
  text: string;
  action: string;
  value?: number;
}

interface ChanceCardModalProps {
  isOpen: boolean;
  card: Card | null;
  cardType: "chance" | "community" | null;
  onClose: () => void;
  onExecute: () => void;
}

/**
 * Animated modal for displaying Chance and Community Chest cards
 */
export function ChanceCardModal({
  isOpen,
  card,
  cardType,
  onClose,
  onExecute,
}: ChanceCardModalProps) {
  if (!card || !cardType) return null;

  const isChance = cardType === "chance";
  const bgColor = isChance
    ? "from-red-900/50 to-red-800/30"
    : "from-blue-900/50 to-blue-800/30";
  const borderColor = isChance ? "border-red-500/40" : "border-blue-500/40";
  const titleColor = isChance ? "text-red-300" : "text-blue-300";
  const icon = isChance ? "🎰" : "🎴";

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-slate-900 border border-yellow-400/50 max-w-md">
        <DialogHeader>
          <DialogTitle className="text-yellow-300">
            {isChance ? "🎰 CHANCE" : "🎴 COMMUNITY CHEST"}
          </DialogTitle>
        </DialogHeader>

        <motion.div
          className={`bg-gradient-to-br ${bgColor} border ${borderColor} rounded-xl p-8 text-center`}
          initial={{ scale: 0.5, rotateY: 180, opacity: 0 }}
          animate={{ scale: 1, rotateY: 0, opacity: 1 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
        >
          {/* Card Icon */}
          <motion.div
            className="text-6xl mb-4"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {icon}
          </motion.div>

          {/* Card Text */}
          <motion.p
            className={`text-2xl font-bold ${titleColor} mb-6 leading-relaxed`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {card.text}
          </motion.p>

          {/* Card Value if applicable */}
          {card.value !== undefined && (
            <motion.div
              className="text-4xl font-black text-yellow-300 mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
            >
              ${card.value}
            </motion.div>
          )}

          {/* Shimmer Effect */}
          <motion.div
            className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white to-transparent opacity-0"
            animate={{ opacity: [0, 0.3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Button
            onClick={onExecute}
            className="w-full px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-slate-900 font-bold rounded-lg shadow-lg"
          >
            OK
          </Button>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Card flip animation component
 */
export function CardFlip({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ rotateY: 0 }}
      animate={{ rotateY: 360 }}
      transition={{ duration: 0.6 }}
      style={{ perspective: 1000 }}
    >
      {children}
    </motion.div>
  );
}
