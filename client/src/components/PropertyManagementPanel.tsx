import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  MortgagePanel,
  RedemptionPanel,
  BuildingSalePanel,
  CashTransferAnimation,
} from "./CashTransferAnimation";
import {
  calculateMortgageValue,
  calculateRedemptionCost,
  calculateHouseSaleValue,
  calculateHotelSaleValue,
  canMortgageProperty,
  canRedeemProperty,
  canSellHouse,
  canSellHotel,
} from "@/lib/mortgage";

interface PropertyManagementPanelProps {
  isOpen: boolean;
  propertyName: string;
  propertyPrice: number;
  houses: number;
  hotels: number;
  isMortgaged: boolean;
  playerBalance: number;
  houseCost: number;
  hotelCost: number;
  onMortgage: () => void;
  onRedeem: () => void;
  onSellHouse: () => void;
  onSellHotel: () => void;
  onClose: () => void;
}

/**
 * Comprehensive property management panel with mortgage and sale options
 */
export function PropertyManagementPanel({
  isOpen,
  propertyName,
  propertyPrice,
  houses,
  hotels,
  isMortgaged,
  playerBalance,
  houseCost,
  hotelCost,
  onMortgage,
  onRedeem,
  onSellHouse,
  onSellHotel,
  onClose,
}: PropertyManagementPanelProps) {
  const [activePanel, setActivePanel] = useState<
    "main" | "mortgage" | "redemption" | "building-sale"
  >("main");
  const [showCashTransfer, setShowCashTransfer] = useState(false);
  const [cashTransferData, setCashTransferData] = useState<{
    amount: number;
    type: "mortgage" | "redemption" | "house-sale" | "hotel-sale";
  }>({
    amount: 0,
    type: "mortgage",
  });

  const mortgageValue = calculateMortgageValue(propertyPrice);
  const redemptionCost = calculateRedemptionCost(mortgageValue);
  const houseSaleValue = calculateHouseSaleValue(houseCost);
  const hotelSaleValue = calculateHotelSaleValue(hotelCost);

  const canMortgage = canMortgageProperty(
    propertyPrice,
    isMortgaged,
    houses > 0 || hotels > 0
  );
  const canRedeem = canRedeemProperty(playerBalance, mortgageValue, isMortgaged);
  const canSell = canSellHouse(playerBalance, houses) || canSellHotel(playerBalance, hotels);

  const handleMortgage = () => {
    setCashTransferData({ amount: mortgageValue, type: "mortgage" as const });
    setShowCashTransfer(true);
    setTimeout(() => {
      onMortgage();
      setActivePanel("main");
    }, 1500);
  };

  const handleRedeem = () => {
    setCashTransferData({ amount: redemptionCost, type: "redemption" as const });
    setShowCashTransfer(true);
    setTimeout(() => {
      onRedeem();
      setActivePanel("main");
    }, 1500);
  };

  const handleSellHouse = () => {
    setCashTransferData({ amount: houseSaleValue, type: "house-sale" as const });
    setShowCashTransfer(true);
    setTimeout(() => {
      onSellHouse();
      setActivePanel("building-sale");
    }, 1500);
  };

  const handleSellHotel = () => {
    setCashTransferData({ amount: hotelSaleValue, type: "hotel-sale" as const });
    setShowCashTransfer(true);
    setTimeout(() => {
      onSellHotel();
      setActivePanel("building-sale");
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
            className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-2 border-yellow-400/40 rounded-2xl p-8 max-w-2xl max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.5, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.5, y: 50 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Main Panel */}
            <AnimatePresence mode="wait">
              {activePanel === "main" && (
                <motion.div
                  key="main"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  {/* Header */}
                  <motion.h2
                    className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500 mb-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    💼 Property Management
                  </motion.h2>

                  {/* Property Info */}
                  <motion.div
                    className="bg-slate-700/50 rounded-lg p-4 mb-6 space-y-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Property:</span>
                      <span className="text-yellow-300 font-bold">{propertyName}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Price:</span>
                      <span className="text-yellow-300 font-bold">${propertyPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Status:</span>
                      <span className={`font-bold ${isMortgaged ? "text-red-300" : "text-green-300"}`}>
                        {isMortgaged ? "🏦 Mortgaged" : "✅ Active"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Buildings:</span>
                      <span className="text-orange-300 font-bold">
                        {houses > 0 && `🏠 ${houses}`}
                        {hotels > 0 && `🏨 ${hotels}`}
                        {houses === 0 && hotels === 0 && "None"}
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

                  {/* Action Buttons Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {/* Mortgage Button */}
                    <motion.button
                      onClick={() => setActivePanel("mortgage")}
                      disabled={!canMortgage}
                      className={`px-4 py-3 rounded-lg font-bold transition-all ${
                        canMortgage
                          ? "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white cursor-pointer"
                          : "bg-slate-600 text-gray-400 cursor-not-allowed opacity-50"
                      }`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      whileHover={canMortgage ? { scale: 1.05 } : {}}
                    >
                      <div className="text-lg mb-1">🏦</div>
                      <div className="text-xs">Mortgage</div>
                      <div className="text-sm font-black">${mortgageValue}</div>
                    </motion.button>

                    {/* Redeem Button */}
                    <motion.button
                      onClick={() => setActivePanel("redemption")}
                      disabled={!canRedeem}
                      className={`px-4 py-3 rounded-lg font-bold transition-all ${
                        canRedeem
                          ? "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white cursor-pointer"
                          : "bg-slate-600 text-gray-400 cursor-not-allowed opacity-50"
                      }`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      whileHover={canRedeem ? { scale: 1.05 } : {}}
                    >
                      <div className="text-lg mb-1">💰</div>
                      <div className="text-xs">Redeem</div>
                      <div className="text-sm font-black">${redemptionCost}</div>
                    </motion.button>

                    {/* Sell Buildings Button */}
                    <motion.button
                      onClick={() => setActivePanel("building-sale")}
                      disabled={!canSell}
                      className={`px-4 py-3 rounded-lg font-bold transition-all col-span-2 ${
                        canSell
                          ? "bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white cursor-pointer"
                          : "bg-slate-600 text-gray-400 cursor-not-allowed opacity-50"
                      }`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                      whileHover={canSell ? { scale: 1.05 } : {}}
                    >
                      <div className="text-lg mb-1">🏠 Sell Buildings</div>
                      <div className="text-xs">
                        {houses > 0 && `Houses: $${houseSaleValue} each`}
                        {hotels > 0 && `Hotels: $${hotelSaleValue} each`}
                      </div>
                    </motion.button>
                  </div>

                  {/* Close Button */}
                  <motion.button
                    onClick={onClose}
                    className="w-full px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg transition-all"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    Close
                  </motion.button>
                </motion.div>
              )}

              {/* Mortgage Panel */}
              {activePanel === "mortgage" && (
                <motion.div
                  key="mortgage"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <MortgagePanel
                    isOpen={true}
                    propertyName={propertyName}
                    propertyPrice={propertyPrice}
                    mortgageValue={mortgageValue}
                    playerBalance={playerBalance}
                    onMortgage={handleMortgage}
                    onClose={() => setActivePanel("main")}
                  />
                </motion.div>
              )}

              {/* Redemption Panel */}
              {activePanel === "redemption" && (
                <motion.div
                  key="redemption"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <RedemptionPanel
                    isOpen={true}
                    propertyName={propertyName}
                    mortgageValue={mortgageValue}
                    redemptionCost={redemptionCost}
                    playerBalance={playerBalance}
                    canRedeem={canRedeem}
                    onRedeem={handleRedeem}
                    onClose={() => setActivePanel("main")}
                  />
                </motion.div>
              )}

              {/* Building Sale Panel */}
              {activePanel === "building-sale" && (
                <motion.div
                  key="building-sale"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <BuildingSalePanel
                    isOpen={true}
                    propertyName={propertyName}
                    houses={houses}
                    hotels={hotels}
                    houseSaleValue={houseSaleValue}
                    hotelSaleValue={hotelSaleValue}
                    playerBalance={playerBalance}
                    onSellHouse={handleSellHouse}
                    onSellHotel={handleSellHotel}
                    onClose={() => setActivePanel("main")}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}

      {/* Cash Transfer Animation */}
      <CashTransferAnimation
        isVisible={showCashTransfer}
        fromPosition={{ x: window.innerWidth / 2, y: window.innerHeight / 2 }}
        toPosition={{ x: window.innerWidth - 100, y: 100 }}
        amount={cashTransferData.amount}
        type={cashTransferData.type}
        onComplete={() => setShowCashTransfer(false)}
      />
    </AnimatePresence>
  );
}
