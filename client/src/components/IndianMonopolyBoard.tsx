import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { INDIAN_BOARD, COLOR_STYLES } from "@/lib/indianBoard";

interface IndianMonopolyBoardProps {
  players: Array<{
    id: number;
    name: string;
    token: string;
    position: number;
    balance: number;
  }>;
  currentPlayerIndex: number;
  onPropertyClick?: (propertyId: number) => void;
}

/**
 * Enhanced Indian Monopoly board with proper sizing and styling
 */
export function IndianMonopolyBoard({
  players,
  currentPlayerIndex,
  onPropertyClick,
}: IndianMonopolyBoardProps) {
  const [hoveredProperty, setHoveredProperty] = useState<number | null>(null);

  // Get players at each position
  const getPlayersAtPosition = (position: number) => {
    return players.filter((p) => p.position === position);
  };

  // Get property color styles
  const getPropertyStyles = (property: typeof INDIAN_BOARD[0]) => {
    return COLOR_STYLES[property.color] || COLOR_STYLES.white;
  };

  // Render a property square
  const renderPropertySquare = (property: typeof INDIAN_BOARD[0], index: number) => {
    const styles = getPropertyStyles(property);
    const playersHere = getPlayersAtPosition(index);
    const isHovered = hoveredProperty === property.id;

    return (
      <motion.div
        key={property.id}
        className={`relative ${styles.bg} ${styles.border} border-2 rounded-lg overflow-hidden cursor-pointer transition-all h-24 w-24 flex flex-col items-center justify-center p-1`}
        onMouseEnter={() => setHoveredProperty(property.id)}
        onMouseLeave={() => setHoveredProperty(null)}
        onClick={() => onPropertyClick?.(property.id)}
        whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255,215,0,0.5)" }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Property color bar (for purchasable properties) */}
        {property.price > 0 && property.type === "city" && (
          <div className={`absolute top-0 left-0 right-0 h-1 ${styles.bg} opacity-80`} />
        )}

        {/* Emoji/Icon - Large and centered */}
        <motion.div
          className="text-3xl mb-1"
          animate={isHovered ? { scale: 1.2 } : { scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          {property.emoji}
        </motion.div>

        {/* Property Name - Small and truncated */}
        <div className={`text-xs font-bold text-center leading-tight truncate w-full ${styles.text}`}>
          {property.name.length > 10 ? property.name.substring(0, 10) + "." : property.name}
        </div>

        {/* Price (for purchasable properties) */}
        {property.price > 0 && (
          <div className={`text-xs font-bold ${styles.text} mt-0.5`}>
            ${property.price}
          </div>
        )}

        {/* Player tokens */}
        {playersHere.length > 0 && (
          <div className="absolute bottom-1 flex gap-0.5">
            {playersHere.map((player) => (
              <motion.div
                key={player.id}
                className={`text-sm ${
                  player.id === currentPlayerIndex ? "ring-2 ring-yellow-300 rounded-full" : ""
                }`}
                animate={{
                  y: [0, -3, 0],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                }}
              >
                {player.token}
              </motion.div>
            ))}
          </div>
        )}

        {/* Hover tooltip */}
        <AnimatePresence>
          {isHovered && property.price > 0 && (
            <motion.div
              className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black/90 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-50"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
            >
              {property.name} - ${property.price}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl p-4 overflow-hidden">
      {/* Board Container - 10x10 grid with special layout for Monopoly */}
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="relative w-full max-w-4xl aspect-square">
          {/* Top row (0-9) - Left to Right */}
          <div className="absolute top-0 left-0 right-0 flex justify-between">
            {INDIAN_BOARD.slice(0, 10).map((prop, idx) => (
              <div key={prop.id} className="flex justify-center">
                {renderPropertySquare(prop, idx)}
              </div>
            ))}
          </div>

          {/* Right column (10-19) - Top to Bottom */}
          <div className="absolute top-0 right-0 bottom-0 flex flex-col justify-between">
            {INDIAN_BOARD.slice(10, 20).map((prop, idx) => (
              <div key={prop.id} className="flex justify-center">
                {renderPropertySquare(prop, 10 + idx)}
              </div>
            ))}
          </div>

          {/* Bottom row (20-29) - Right to Left */}
          <div className="absolute bottom-0 left-0 right-0 flex flex-row-reverse justify-between">
            {INDIAN_BOARD.slice(20, 30).map((prop, idx) => (
              <div key={prop.id} className="flex justify-center">
                {renderPropertySquare(prop, 20 + idx)}
              </div>
            ))}
          </div>

          {/* Left column (30-39) - Bottom to Top */}
          <div className="absolute top-0 left-0 bottom-0 flex flex-col-reverse justify-between">
            {INDIAN_BOARD.slice(30, 40).map((prop, idx) => (
              <div key={prop.id} className="flex justify-center">
                {renderPropertySquare(prop, 30 + idx)}
              </div>
            ))}
          </div>

          {/* Center area with game info */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <motion.h1
                className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500 mb-2"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                MONOPOLY
              </motion.h1>
              <p className="text-gray-400 text-sm">India Edition</p>
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-2 left-2 text-xs text-gray-400 space-y-1">
        <div>🏛️ Cities | 🚂 Railways | ⚡ Utilities</div>
        <div>📦 Community Chest | 🎲 Chance | 💸 Tax</div>
      </div>
    </div>
  );
}

/**
 * Property card component for bank counter display
 */
interface PropertyCardProps {
  property: typeof INDIAN_BOARD[0];
  ownerName?: string;
  isOwned: boolean;
}

export function PropertyCard({ property, ownerName, isOwned }: PropertyCardProps) {
  const styles = COLOR_STYLES[property.color] || COLOR_STYLES.white;

  return (
    <motion.div
      className={`${styles.bg} ${styles.border} border-2 rounded-lg p-3 h-full flex flex-col items-center justify-center text-center`}
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      {/* Emoji */}
      <div className="text-3xl mb-2">{property.emoji}</div>

      {/* Name */}
      <div className={`text-sm font-bold ${styles.text} mb-1`}>{property.name}</div>

      {/* Price or Status */}
      {property.price > 0 ? (
        <div className={`text-xs ${styles.text}`}>${property.price}</div>
      ) : (
        <div className={`text-xs ${styles.text}`}>{property.type}</div>
      )}

      {/* Owner info */}
      {isOwned && ownerName && (
        <div className="text-xs text-yellow-300 font-bold mt-1">✓ {ownerName}</div>
      )}

      {/* Buildings */}
      {property.houses > 0 && (
        <div className="text-lg mt-1">{"🏠".repeat(property.houses)}</div>
      )}
      {property.hotels > 0 && <div className="text-lg mt-1">🏨</div>}
    </motion.div>
  );
}
