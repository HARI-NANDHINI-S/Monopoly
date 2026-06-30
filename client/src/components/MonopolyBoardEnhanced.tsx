import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo } from "react";
import { MONOPOLY_PROPERTIES, Property } from "@/lib/gameLogic";
import { PropertyCardWithBuildings, BuildingUpgradePanel } from "./ConstructionAnimation";

interface Player {
  id: number;
  name: string;
  token: string;
  position: number;
  balance: number;
  properties: string[];
  inJail: boolean;
}

interface PropertyState {
  id: string;
  owner: number | null;
  houses: number;
  hotels: number;
}

interface MonopolyBoardEnhancedProps {
  players: Player[];
  currentPlayerIndex: number;
  properties: PropertyState[];
  onPropertyClick?: (propertyId: string) => void;
  onBuildHouse?: (propertyId: string) => void;
  onBuildHotel?: (propertyId: string) => void;
}

/**
 * Enhanced Monopoly board with building visualization
 */
export function MonopolyBoardEnhanced({
  players,
  currentPlayerIndex,
  properties,
  onPropertyClick,
  onBuildHouse,
  onBuildHotel,
}: MonopolyBoardEnhancedProps) {
  const [selectedProperty, setSelectedProperty] = useState<string | null>(null);
  const [showBuildingPanel, setShowBuildingPanel] = useState(false);

  // Get property details
  const getPropertyDetails = (propertyId: string | number) => {
    return MONOPOLY_PROPERTIES.find((sq: Property) => String(sq.id) === String(propertyId)) as Property | undefined;
  };

  // Get property state
  const getPropertyState = (propertyId: string | number) => {
    return properties.find((p) => String(p.id) === String(propertyId));
  };

  // Get owner name
  const getOwnerName = (ownerId: number | null) => {
    if (ownerId === null) return undefined;
    return players[ownerId]?.name;
  };

  // Get owner color
  const getOwnerColor = (ownerId: number | null) => {
    const colors = [
      "from-red-500 to-red-600",
      "from-blue-500 to-blue-600",
      "from-green-500 to-green-600",
      "from-yellow-500 to-yellow-600",
      "from-purple-500 to-purple-600",
      "from-pink-500 to-pink-600",
      "from-orange-500 to-orange-600",
      "from-cyan-500 to-cyan-600",
    ];
    return ownerId !== null ? colors[ownerId % colors.length] : "from-gray-400 to-gray-500";
  };

  const handlePropertyClick = (propertyId: string) => {
    const property = getPropertyDetails(propertyId);
    if (property && property.price > 0) {
      setSelectedProperty(propertyId);
      setShowBuildingPanel(true);
      onPropertyClick?.(propertyId);
    }
  };

  const handleBuildHouse = () => {
    if (selectedProperty) {
      onBuildHouse?.(selectedProperty);
    }
  };

  const handleBuildHotel = () => {
    if (selectedProperty) {
      onBuildHotel?.(selectedProperty);
    }
  };

  const currentPlayer = players[currentPlayerIndex];
  const selectedPropDetails = selectedProperty ? getPropertyDetails(selectedProperty) : null;
  const selectedPropState = selectedProperty ? getPropertyState(selectedProperty) : null;

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl overflow-hidden">
      {/* Board Grid */}
      <div className="grid grid-cols-10 gap-1 p-4 h-full">
        {MONOPOLY_PROPERTIES.map((square: Property, idx: number) => {
          const propState = getPropertyState(square.id);
          const isOwned = propState?.owner !== null && propState?.owner !== undefined;
          const ownerName = isOwned ? getOwnerName(propState?.owner || null) : undefined;
          const ownerColor = getOwnerColor(propState?.owner || null);
          const hasBuildings = propState && (propState.houses > 0 || propState.hotels > 0);

          // Check if any player is on this square
          const playersHere = players.filter((p) => String(p.position) === String(idx));

          return (
            <motion.div
              key={square.id}
              className={`relative rounded-lg p-2 cursor-pointer overflow-hidden border-2 transition-all ${
                square.price > 0
                  ? "border-yellow-400/50 hover:border-yellow-400"
                  : "border-gray-500/50 hover:border-gray-400"
              } ${
                isOwned
                  ? "bg-gradient-to-br " + ownerColor
                  : "bg-gradient-to-br from-slate-700 to-slate-800"
              }`}
              onClick={() => handlePropertyClick(String(square.id))}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Property Name */}
              <div className="text-xs font-bold text-white truncate mb-1">
                {square.name}
              </div>

              {/* Price */}
              {square.price > 0 && (
                <div className="text-xs text-gray-200 mb-1">
                  ${square.price}
                </div>
              )}

              {/* Buildings */}
              {hasBuildings && (
                <div className="flex gap-0.5 mb-1">
                  {Array.from({ length: propState.houses }).map((_, i) => (
                    <motion.span
                      key={`house-${i}`}
                      className="text-sm"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      🏠
                    </motion.span>
                  ))}
                  {propState.hotels > 0 && (
                    <motion.span
                      className="text-sm"
                      initial={{ scale: 0, rotate: 180 }}
                      animate={{ scale: 1, rotate: 0 }}
                    >
                      🏨
                    </motion.span>
                  )}
                </div>
              )}

              {/* Player Tokens */}
              {playersHere.length > 0 && (
                <div className="flex flex-wrap gap-0.5">
                  {playersHere.map((player) => (
                    <motion.div
                      key={player.id}
                      className={`text-lg ${
                        player.id === currentPlayerIndex ? "ring-2 ring-yellow-300" : ""
                      }`}
                      animate={{
                        y: [0, -2, 0],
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

              {/* Owner indicator */}
              {isOwned && (
                <div className="absolute top-1 right-1 w-2 h-2 bg-yellow-300 rounded-full" />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Building Panel Modal */}
      <AnimatePresence>
        {showBuildingPanel && selectedPropDetails && selectedPropState && (
          <BuildingUpgradePanel
            propertyName={selectedPropDetails.name}
            currentHouses={selectedPropState.houses}
            currentHotels={selectedPropState.hotels}
            houseCost={50}
            hotelCost={50}
            playerBalance={currentPlayer?.balance || 0}
            onBuildHouse={handleBuildHouse}
            onBuildHotel={handleBuildHotel}
            onClose={() => setShowBuildingPanel(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Property card grid view for player's properties
 */
interface PropertyGridProps {
  properties: PropertyState[];
  onBuildHouse?: (propertyId: string) => void;
  onBuildHotel?: (propertyId: string) => void;
}

export function PropertyGrid({
  properties,
  onBuildHouse,
  onBuildHotel,
}: PropertyGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {properties.map((prop: PropertyState) => {
        const details = MONOPOLY_PROPERTIES.find((sq: Property) => String(sq.id) === String(prop.id));
        if (!details) return null;

        return (
          <motion.div
            key={prop.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
          >
            <PropertyCardWithBuildings
              propertyName={details.name}
              houses={prop.houses}
              hotels={prop.hotels}
              ownerColor="from-yellow-400 to-yellow-600"
            />
          </motion.div>
        );
      })}
    </div>
  );
}
