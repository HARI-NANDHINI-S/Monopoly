import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface CashTransferAnimationProps {
  isVisible: boolean;
  fromPosition: { x: number; y: number };
  toPosition: { x: number; y: number };
  amount: number;
  type: "mortgage" | "redemption" | "house-sale" | "hotel-sale";
  onComplete?: () => void;
}

/**
 * Animated cash transfer between positions
 */
export function CashTransferAnimation({
  isVisible,
  fromPosition,
  toPosition,
  amount,
  type,
  onComplete,
}: CashTransferAnimationProps) {
  const getIcon = () => {
    switch (type) {
      case "mortgage":
        return "🏦";
      case "redemption":
        return "💰";
      case "house-sale":
        return "🏠";
      case "hotel-sale":
        return "🏨";
      default:
        return "💵";
    }
  };

  const getColor = () => {
    switch (type) {
      case "mortgage":
        return "from-blue-400 to-blue-600";
      case "redemption":
        return "from-green-400 to-green-600";
      case "house-sale":
        return "from-red-400 to-red-600";
      case "hotel-sale":
        return "from-purple-400 to-purple-600";
      default:
        return "from-yellow-400 to-yellow-600";
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Money bills floating from source to destination */}
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={`bill-${i}`}
              className="fixed pointer-events-none"
              initial={{
                x: fromPosition.x,
                y: fromPosition.y,
                opacity: 1,
                scale: 1,
              }}
              animate={{
                x: toPosition.x + (Math.random() - 0.5) * 50,
                y: toPosition.y + (Math.random() - 0.5) * 50,
                opacity: 0,
                scale: 0.5,
                rotate: 360,
              }}
              transition={{
                duration: 1.2,
                delay: i * 0.1,
                ease: "easeInOut",
              }}
              onAnimationComplete={() => {
                if (i === 4) onComplete?.();
              }}
            >
              <motion.div
                className="text-2xl font-bold"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 0.6, repeat: Infinity }}
              >
                💵
              </motion.div>
            </motion.div>
          ))}

          {/* Icon at destination */}
          <motion.div
            className="fixed pointer-events-none"
            style={{
              left: toPosition.x,
              top: toPosition.y,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="text-5xl"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 1.2,
                repeat: 1,
              }}
            >
              {getIcon()}
            </motion.div>
          </motion.div>

          {/* Amount text */}
          <motion.div
            className="fixed pointer-events-none text-center"
            style={{
              left: toPosition.x,
              top: toPosition.y + 60,
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <div className={`text-3xl font-black bg-gradient-to-r ${getColor()} bg-clip-text text-transparent`}>
              +${amount.toLocaleString()}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/**
 * Mortgage panel for mortgaging properties
 */
interface MortgagePanelProps {
  isOpen: boolean;
  propertyName: string;
  propertyPrice: number;
  mortgageValue: number;
  playerBalance: number;
  onMortgage: () => void;
  onClose: () => void;
}

export function MortgagePanel({
  isOpen,
  propertyName,
  propertyPrice,
  mortgageValue,
  playerBalance,
  onMortgage,
  onClose,
}: MortgagePanelProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleMortgage = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onMortgage();
      setIsProcessing(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-2 border-blue-400/40 rounded-2xl p-8 max-w-md"
            initial={{ scale: 0.5, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.5, y: 50 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <motion.h2
              className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-500 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              🏦 Mortgage Property
            </motion.h2>

            {/* Property Details */}
            <motion.div
              className="bg-slate-700/50 rounded-lg p-4 mb-6 space-y-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Property:</span>
                <span className="text-blue-300 font-bold">{propertyName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Property Price:</span>
                <span className="text-yellow-300 font-bold">${propertyPrice.toLocaleString()}</span>
              </div>
              <div className="border-t border-slate-600 pt-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Mortgage Value (50%):</span>
                  <span className="text-green-300 font-bold text-lg">${mortgageValue.toLocaleString()}</span>
                </div>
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
              <p className="text-green-200 text-sm mt-2">
                After Mortgage: ${(playerBalance + mortgageValue).toLocaleString()}
              </p>
            </motion.div>

            {/* Warning */}
            <motion.div
              className="bg-yellow-900/30 border border-yellow-500/40 rounded-lg p-3 mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <p className="text-yellow-300 text-sm">
                ⚠️ Once mortgaged, you cannot collect rent on this property. You must redeem it to use it again.
              </p>
            </motion.div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <motion.button
                onClick={onClose}
                disabled={isProcessing}
                className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg transition-all disabled:opacity-50"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                Cancel
              </motion.button>
              <motion.button
                onClick={handleMortgage}
                disabled={isProcessing}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold rounded-lg shadow-lg disabled:opacity-50"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                {isProcessing ? "Processing..." : "Mortgage"}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Redemption panel for redeeming mortgaged properties
 */
interface RedemptionPanelProps {
  isOpen: boolean;
  propertyName: string;
  mortgageValue: number;
  redemptionCost: number;
  playerBalance: number;
  canRedeem: boolean;
  onRedeem: () => void;
  onClose: () => void;
}

export function RedemptionPanel({
  isOpen,
  propertyName,
  mortgageValue,
  redemptionCost,
  playerBalance,
  canRedeem,
  onRedeem,
  onClose,
}: RedemptionPanelProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleRedeem = () => {
    if (!canRedeem) return;
    setIsProcessing(true);
    setTimeout(() => {
      onRedeem();
      setIsProcessing(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-2 border-green-400/40 rounded-2xl p-8 max-w-md"
            initial={{ scale: 0.5, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.5, y: 50 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <motion.h2
              className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-green-500 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              💰 Redeem Property
            </motion.h2>

            {/* Property Details */}
            <motion.div
              className="bg-slate-700/50 rounded-lg p-4 mb-6 space-y-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Property:</span>
                <span className="text-green-300 font-bold">{propertyName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Mortgage Value:</span>
                <span className="text-yellow-300 font-bold">${mortgageValue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Interest (10%):</span>
                <span className="text-red-300 font-bold">${(redemptionCost - mortgageValue).toLocaleString()}</span>
              </div>
              <div className="border-t border-slate-600 pt-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Total Cost:</span>
                  <span className="text-red-400 font-bold text-lg">${redemptionCost.toLocaleString()}</span>
                </div>
              </div>
            </motion.div>

            {/* Player Balance */}
            <motion.div
              className={`rounded-lg p-3 mb-6 border ${
                canRedeem
                  ? "bg-green-900/30 border-green-500/40"
                  : "bg-red-900/30 border-red-500/40"
              }`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <p className={`font-bold ${canRedeem ? "text-green-300" : "text-red-300"}`}>
                Your Balance: ${playerBalance.toLocaleString()}
              </p>
              {!canRedeem && (
                <p className="text-red-200 text-sm mt-2">
                  ⚠️ Insufficient funds. You need ${(redemptionCost - playerBalance).toLocaleString()} more.
                </p>
              )}
            </motion.div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <motion.button
                onClick={onClose}
                disabled={isProcessing}
                className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg transition-all disabled:opacity-50"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Cancel
              </motion.button>
              <motion.button
                onClick={handleRedeem}
                disabled={isProcessing || !canRedeem}
                className={`flex-1 px-6 py-3 font-bold rounded-lg shadow-lg transition-all ${
                  canRedeem
                    ? "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
                    : "bg-slate-600 text-gray-400 cursor-not-allowed opacity-50"
                }`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                {isProcessing ? "Processing..." : "Redeem"}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Building sale panel for selling houses/hotels
 */
interface BuildingSalePanelProps {
  isOpen: boolean;
  propertyName: string;
  houses: number;
  hotels: number;
  houseSaleValue: number;
  hotelSaleValue: number;
  playerBalance: number;
  onSellHouse: () => void;
  onSellHotel: () => void;
  onClose: () => void;
}

export function BuildingSalePanel({
  isOpen,
  propertyName,
  houses,
  hotels,
  houseSaleValue,
  hotelSaleValue,
  playerBalance,
  onSellHouse,
  onSellHotel,
  onClose,
}: BuildingSalePanelProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSellHouse = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onSellHouse();
      setIsProcessing(false);
    }, 1500);
  };

  const handleSellHotel = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onSellHotel();
      setIsProcessing(false);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-2 border-orange-400/40 rounded-2xl p-8 max-w-md"
            initial={{ scale: 0.5, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.5, y: 50 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <motion.h2
              className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-orange-500 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              Sell Buildings
            </motion.h2>

            {/* Property Details */}
            <motion.div
              className="bg-slate-700/50 rounded-lg p-4 mb-6 space-y-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Property:</span>
                <span className="text-orange-300 font-bold">{propertyName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Houses:</span>
                <span className="text-red-300 font-bold">{houses > 0 ? "🏠".repeat(houses) : "None"}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Hotels:</span>
                <span className="text-purple-300 font-bold">{hotels > 0 ? "🏨" : "None"}</span>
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
                Current Balance: ${playerBalance.toLocaleString()}
              </p>
            </motion.div>

            {/* Sell Options */}
            <div className="space-y-3 mb-6">
              {/* Sell House */}
              <motion.button
                onClick={handleSellHouse}
                disabled={houses === 0 || isProcessing}
                className={`w-full px-6 py-4 rounded-lg font-bold transition-all ${
                  houses > 0
                    ? "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white cursor-pointer"
                    : "bg-slate-600 text-gray-400 cursor-not-allowed opacity-50"
                }`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center justify-between">
                  <span>🏠 Sell House</span>
                  <span>+${houseSaleValue}</span>
                </div>
              </motion.button>

              {/* Sell Hotel */}
              <motion.button
                onClick={handleSellHotel}
                disabled={hotels === 0 || isProcessing}
                className={`w-full px-6 py-4 rounded-lg font-bold transition-all ${
                  hotels > 0
                    ? "bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white cursor-pointer"
                    : "bg-slate-600 text-gray-400 cursor-not-allowed opacity-50"
                }`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex items-center justify-between">
                  <span>🏨 Sell Hotel</span>
                  <span>+${hotelSaleValue}</span>
                </div>
              </motion.button>
            </div>

            {/* Close Button */}
            <motion.button
              onClick={onClose}
              disabled={isProcessing}
              className="w-full px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg transition-all disabled:opacity-50"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              Close
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
