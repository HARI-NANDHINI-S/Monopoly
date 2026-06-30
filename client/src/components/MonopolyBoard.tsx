import { motion } from "framer-motion";
import type { GameState } from "@/lib/gameLogic";

interface MonopolyBoardProps {
  gameState: GameState;
  isRolling: boolean;
}

/**
 * Attractive and animated Monopoly board with dynamic player tokens
 */
export function MonopolyBoard({ gameState, isRolling }: MonopolyBoardProps) {
  const getColorClass = (color: string): string => {
    const colorMap: { [key: string]: string } = {
      brown: "bg-amber-900 border-amber-700",
      "light-blue": "bg-cyan-400 border-cyan-500",
      pink: "bg-pink-500 border-pink-600",
      orange: "bg-orange-500 border-orange-600",
      red: "bg-red-500 border-red-600",
      yellow: "bg-yellow-400 border-yellow-500",
      green: "bg-green-600 border-green-700",
      blue: "bg-blue-700 border-blue-800",
      black: "bg-gray-700 border-gray-800",
      white: "bg-white border-gray-300",
      gray: "bg-gray-400 border-gray-500",
    };
    return colorMap[color] || "bg-gray-500 border-gray-600";
  };

  const getPropertyName = (name: string): string => {
    if (name.length > 12) {
      return name.split(" ")[0];
    }
    return name;
  };

  return (
    <div className="relative w-full aspect-square bg-gradient-to-br from-green-700 to-green-800 rounded-xl border-4 border-yellow-400 shadow-2xl p-4 overflow-hidden">
      {/* Board Grid */}
      <div className="absolute inset-0 p-4">
        {/* Top Row (Properties 30-39) */}
        <div className="absolute top-0 left-0 right-0 h-24 flex flex-row-reverse gap-0.5 p-2">
          {gameState.properties
            .slice(30, 40)
            .reverse()
            .map((prop, idx) => (
              <PropertySquare
                key={prop.id}
                property={prop}
                colorClass={getColorClass(prop.color)}
                owner={
                  prop.owner !== null
                    ? gameState.players[prop.owner]
                    : undefined
                }
                isVertical={false}
              />
            ))}
        </div>

        {/* Bottom Row (Properties 0-9) */}
        <div className="absolute bottom-0 left-0 right-0 h-24 flex gap-0.5 p-2">
          {gameState.properties.slice(0, 10).map((prop) => (
            <PropertySquare
              key={prop.id}
              property={prop}
              colorClass={getColorClass(prop.color)}
              owner={
                prop.owner !== null
                  ? gameState.players[prop.owner]
                  : undefined
              }
              isVertical={false}
            />
          ))}
        </div>

        {/* Left Column (Properties 10-19) */}
        <div className="absolute left-0 top-24 bottom-24 w-24 flex flex-col-reverse gap-0.5 p-2">
          {gameState.properties
            .slice(10, 20)
            .reverse()
            .map((prop) => (
              <PropertySquare
                key={prop.id}
                property={prop}
                colorClass={getColorClass(prop.color)}
                owner={
                  prop.owner !== null
                    ? gameState.players[prop.owner]
                    : undefined
                }
                isVertical={true}
              />
            ))}
        </div>

        {/* Right Column (Properties 20-29) */}
        <div className="absolute right-0 top-24 bottom-24 w-24 flex flex-col gap-0.5 p-2">
          {gameState.properties.slice(20, 30).map((prop) => (
            <PropertySquare
              key={prop.id}
              property={prop}
              colorClass={getColorClass(prop.color)}
              owner={
                prop.owner !== null
                  ? gameState.players[prop.owner]
                  : undefined
              }
              isVertical={true}
            />
          ))}
        </div>

        {/* Center - Free Parking */}
        <div className="absolute inset-24 flex items-center justify-center">
          <motion.div
            className="text-center"
            animate={{
              scale: isRolling ? 1.1 : 1,
            }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-6xl mb-2">🅿️</div>
            <div className="text-white font-bold text-sm">Free Parking</div>
          </motion.div>
        </div>

        {/* Player Tokens with Animation */}
        {gameState.players.map((player, playerIdx) => {
          const position = player.position;
          const boardPositions: { [key: number]: { x: string; y: string } } =
            generateBoardPositions();

          const pos = boardPositions[position] || { x: "50%", y: "50%" };
          const isCurrentPlayer =
            playerIdx === gameState.players.findIndex((_, i) => i === playerIdx);

          return (
            <motion.div
              key={playerIdx}
              className={`absolute w-12 h-12 flex items-center justify-center text-3xl rounded-full border-2 border-white shadow-lg z-10`}
              animate={{
                left: pos.x,
                top: pos.y,
                scale: isCurrentPlayer ? 1.2 : 1,
                filter: isCurrentPlayer
                  ? "drop-shadow(0 0 15px rgba(250, 204, 21, 0.8))"
                  : "drop-shadow(0 0 5px rgba(0, 0, 0, 0.5))",
              }}
              transition={{
                duration: isRolling ? 0.05 : 0.6,
                ease: "easeInOut",
              }}
              style={{
                transform: "translate(-50%, -50%)",
              }}
            >
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-full w-full h-full flex items-center justify-center border-2 border-yellow-400">
                {player.token}
              </div>
            </motion.div>
          );
        })}

        {/* Coin Indicators for Player Money */}
        {gameState.players.map((player, playerIdx) => {
          const position = player.position;
          const boardPositions: { [key: number]: { x: string; y: string } } =
            generateBoardPositions();

          const pos = boardPositions[position] || { x: "50%", y: "50%" };

          return (
            <motion.div
              key={`coins-${playerIdx}`}
              className="absolute text-xl"
              animate={{
                left: `calc(${pos.x} + 30px)`,
                top: `calc(${pos.y} + 30px)`,
              }}
              transition={{ duration: 0.6 }}
              style={{
                transform: "translate(-50%, -50%)",
              }}
            >
              <motion.div
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                💰
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Decorative Border */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 border-4 border-yellow-400/30 rounded-xl" />
        <div className="absolute inset-2 border-2 border-yellow-300/20 rounded-lg" />
      </div>
    </div>
  );
}

/**
 * Individual property square component
 */
function PropertySquare({
  property,
  colorClass,
  owner,
  isVertical,
}: {
  property: any;
  colorClass: string;
  owner?: any;
  isVertical: boolean;
}) {
  return (
    <motion.div
      className={`flex-1 ${colorClass} rounded-lg border-2 border-gray-800 p-1 flex flex-col items-center justify-center text-xs font-bold text-center overflow-hidden relative group hover:shadow-lg transition-shadow`}
      whileHover={{ scale: 1.05 }}
      layout
    >
      {/* Property Color Bar */}
      <div
        className={`absolute top-0 left-0 right-0 h-1 ${colorClass}`}
      />

      {/* Property Name */}
      <span className="text-gray-900 dark:text-white truncate text-xs">
        {property.name.split(" ")[0]}
      </span>

      {/* Price */}
      {property.price > 0 && (
        <span className="text-xs text-gray-700 dark:text-gray-300">
          ${property.price}
        </span>
      )}

      {/* Owner Indicator */}
      {owner && (
        <motion.div
          className="absolute bottom-1 right-1 w-4 h-4 bg-white rounded-full border-2 border-gray-900 flex items-center justify-center text-xs"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring" }}
        >
          {owner.token}
        </motion.div>
      )}

      {/* House/Hotel Indicator */}
      {property.houses > 0 && (
        <div className="absolute top-1 right-1 flex gap-0.5">
          {[...Array(property.houses)].map((_, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 bg-red-500 rounded-sm border border-red-700"
            />
          ))}
        </div>
      )}

      {property.hotels > 0 && (
        <div className="absolute top-1 right-1 w-2 h-2 bg-red-700 rounded-sm border border-red-900" />
      )}

      {/* Hover Tooltip */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-gray-900 text-white text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
        {property.name}
        {owner && <div>Owner: {owner.name}</div>}
        {property.price > 0 && <div>Price: ${property.price}</div>}
      </div>
    </motion.div>
  );
}

/**
 * Generate board positions for player tokens (40 squares)
 */
function generateBoardPositions(): { [key: number]: { x: string; y: string } } {
  const positions: { [key: number]: { x: string; y: string } } = {};

  // Bottom row (0-9): left to right
  for (let i = 0; i < 10; i++) {
    positions[i] = {
      x: `${10 + (i * 8)}%`,
      y: "90%",
    };
  }

  // Right column (10-19): bottom to top
  for (let i = 10; i < 20; i++) {
    positions[i] = {
      x: "90%",
      y: `${90 - ((i - 10) * 8)}%`,
    };
  }

  // Top row (20-29): right to left
  for (let i = 20; i < 30; i++) {
    positions[i] = {
      x: `${90 - ((i - 20) * 8)}%`,
      y: "10%",
    };
  }

  // Left column (30-39): top to bottom
  for (let i = 30; i < 40; i++) {
    positions[i] = {
      x: "10%",
      y: `${10 + ((i - 30) * 8)}%`,
    };
  }

  return positions;
}
