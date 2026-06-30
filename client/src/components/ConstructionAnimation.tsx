import { motion } from "framer-motion";
import { useState } from "react";

interface ConstructionAnimationProps {
  type: "house" | "hotel";
  isVisible: boolean;
  position?: { x: number; y: number };
  onComplete?: () => void;
}

/**
 * Construction animation for building houses and hotels
 */
export function ConstructionAnimation({
  type,
  isVisible,
  position = { x: 0, y: 0 },
  onComplete,
}: ConstructionAnimationProps) {
  if (!isVisible) return null;

  const isHotel = type === "hotel";
  const icon = isHotel ? "🏨" : "🏠";
  const color = isHotel ? "from-purple-400 to-purple-600" : "from-red-400 to-red-600";

  return (
    <motion.div
      className="fixed pointer-events-none"
      style={{ left: position.x, top: position.y }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0 }}
      transition={{ duration: 0.3 }}
      onAnimationComplete={onComplete}
    >
      {/* Main building icon */}
      <motion.div
        className="text-6xl"
        animate={{
          y: [0, -30, 0],
          rotate: [0, 360],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
        }}
      >
        {icon}
      </motion.div>

      {/* Construction particles */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-2 h-2 bg-gradient-to-r ${color} rounded-full`}
          style={{
            left: "50%",
            top: "50%",
            marginLeft: "-4px",
            marginTop: "-4px",
          }}
          animate={{
            x: Math.cos((i / 8) * Math.PI * 2) * 60,
            y: Math.sin((i / 8) * Math.PI * 2) * 60,
            opacity: [1, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: i * 0.1,
          }}
        />
      ))}

      {/* Sparkles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute text-yellow-300"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: Math.random() * 1.5,
          }}
        >
          ✨
        </motion.div>
      ))}
    </motion.div>
  );
}

/**
 * Building upgrade panel for property
 */
interface BuildingUpgradePanelProps {
  propertyName: string;
  currentHouses: number;
  currentHotels: number;
  houseCost: number;
  hotelCost: number;
  playerBalance: number;
  onBuildHouse: () => void;
  onBuildHotel: () => void;
  onClose: () => void;
}

export function BuildingUpgradePanel({
  propertyName,
  currentHouses,
  currentHotels,
  houseCost,
  hotelCost,
  playerBalance,
  onBuildHouse,
  onBuildHotel,
  onClose,
}: BuildingUpgradePanelProps) {
  const [isBuilding, setIsBuilding] = useState(false);
  const [buildingType, setBuildingType] = useState<"house" | "hotel" | null>(null);

  const canBuildHouse = playerBalance >= houseCost && currentHouses < 4 && currentHotels === 0;
  const canBuildHotel = playerBalance >= hotelCost && currentHouses === 4 && currentHotels === 0;

  const handleBuildHouse = () => {
    setIsBuilding(true);
    setBuildingType("house");
    setTimeout(() => {
      onBuildHouse();
      setIsBuilding(false);
      setBuildingType(null);
    }, 1500);
  };

  const handleBuildHotel = () => {
    setIsBuilding(true);
    setBuildingType("hotel");
    setTimeout(() => {
      onBuildHotel();
      setIsBuilding(false);
      setBuildingType(null);
    }, 1500);
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-2 border-yellow-400/40 rounded-2xl p-8 max-w-md"
        initial={{ scale: 0.5, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.5, y: 50 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <motion.h2
          className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {propertyName}
        </motion.h2>

        {/* Current Status */}
        <motion.div
          className="bg-slate-700/50 rounded-lg p-4 mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-300">Current Houses:</span>
            <span className="text-yellow-300 font-bold text-lg">
              {currentHouses > 0 ? "🏠".repeat(currentHouses) : "None"}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Current Hotels:</span>
            <span className="text-purple-300 font-bold text-lg">
              {currentHotels > 0 ? "🏨".repeat(currentHotels) : "None"}
            </span>
          </div>
        </motion.div>

        {/* Player Balance */}
        <motion.div
          className="bg-green-900/30 border border-green-500/40 rounded-lg p-3 mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-green-300 font-bold">
            Your Balance: ${playerBalance.toLocaleString()}
          </p>
        </motion.div>

        {/* Build Options */}
        <div className="space-y-3 mb-6">
          {/* Build House */}
          <motion.button
            onClick={handleBuildHouse}
            disabled={!canBuildHouse || isBuilding}
            className={`w-full px-6 py-4 rounded-lg font-bold transition-all ${
              canBuildHouse
                ? "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white cursor-pointer"
                : "bg-slate-600 text-gray-400 cursor-not-allowed opacity-50"
            }`}
            whileHover={canBuildHouse ? { scale: 1.05 } : {}}
            whileTap={canBuildHouse ? { scale: 0.95 } : {}}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center justify-between">
              <span>🏠 Build House</span>
              <span>${houseCost}</span>
            </div>
            {!canBuildHouse && (
              <div className="text-xs mt-1">
                {currentHotels > 0
                  ? "Cannot build with hotel"
                  : currentHouses >= 4
                  ? "Max houses reached"
                  : "Insufficient funds"}
              </div>
            )}
          </motion.button>

          {/* Build Hotel */}
          <motion.button
            onClick={handleBuildHotel}
            disabled={!canBuildHotel || isBuilding}
            className={`w-full px-6 py-4 rounded-lg font-bold transition-all ${
              canBuildHotel
                ? "bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white cursor-pointer"
                : "bg-slate-600 text-gray-400 cursor-not-allowed opacity-50"
            }`}
            whileHover={canBuildHotel ? { scale: 1.05 } : {}}
            whileTap={canBuildHotel ? { scale: 0.95 } : {}}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center justify-between">
              <span>🏨 Build Hotel</span>
              <span>${hotelCost}</span>
            </div>
            {!canBuildHotel && (
              <div className="text-xs mt-1">
                {currentHotels > 0
                  ? "Hotel already built"
                  : currentHouses < 4
                  ? "Need 4 houses first"
                  : "Insufficient funds"}
              </div>
            )}
          </motion.button>
        </div>

        {/* Close Button */}
        <motion.button
          onClick={onClose}
          disabled={isBuilding}
          className="w-full px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg transition-all disabled:opacity-50"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          {isBuilding ? "Building..." : "Close"}
        </motion.button>

        {/* Building Animation */}
        <ConstructionAnimation
          type={buildingType || "house"}
          isVisible={isBuilding}
          position={{ x: 200, y: 150 }}
        />
      </motion.div>
    </motion.div>
  );
}

/**
 * Property card with building visualization
 */
interface PropertyCardWithBuildingsProps {
  propertyName: string;
  houses: number;
  hotels: number;
  owner?: string;
  ownerColor?: string;
}

export function PropertyCardWithBuildings({
  propertyName,
  houses,
  hotels,
  owner,
  ownerColor = "from-yellow-400 to-yellow-600",
}: PropertyCardWithBuildingsProps) {
  return (
    <motion.div
      className={`bg-gradient-to-br ${ownerColor} rounded-lg p-4 relative overflow-hidden`}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {/* Property Name */}
      <h3 className="text-white font-bold text-sm mb-2">{propertyName}</h3>

      {/* Owner */}
      {owner && (
        <p className="text-white text-xs mb-3">Owner: {owner}</p>
      )}

      {/* Building Display */}
      <div className="flex items-center justify-center gap-1 min-h-8">
        {/* Houses */}
        {Array.from({ length: houses }).map((_, i) => (
          <motion.div
            key={`house-${i}`}
            initial={{ scale: 0, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ delay: i * 0.1, type: "spring" }}
          >
            <span className="text-2xl">🏠</span>
          </motion.div>
        ))}

        {/* Hotel */}
        {hotels > 0 && (
          <motion.div
            initial={{ scale: 0, rotate: 180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <span className="text-2xl">🏨</span>
          </motion.div>
        )}
      </div>

      {/* Shine effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0"
        animate={{ opacity: [0, 0.3, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.div>
  );
}
