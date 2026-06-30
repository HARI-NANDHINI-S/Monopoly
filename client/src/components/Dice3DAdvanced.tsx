import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface Dice3DAdvancedProps {
  dice1: number;
  dice2: number;
  isRolling: boolean;
}

/**
 * Advanced 3D dice with physics-based bouncing and realistic rolling
 */
export function Dice3DAdvanced({ dice1, dice2, isRolling }: Dice3DAdvancedProps) {
  const [dice1State, setDice1State] = useState({
    rotation: { x: 0, y: 0, z: 0 },
    position: { x: 0, y: 0 },
    scale: 1,
  });

  const [dice2State, setDice2State] = useState({
    rotation: { x: 0, y: 0, z: 0 },
    position: { x: 0, y: 0 },
    scale: 1,
  });

  const animationRef = useRef<NodeJS.Timeout | null>(null);

  // Physics simulation for bouncing
  useEffect(() => {
    if (!isRolling) {
      // Set final rotation based on result
      setDice1State((prev) => ({
        ...prev,
        rotation: getDiceRotation(dice1),
        position: { x: -40, y: 0 },
        scale: 1,
      }));

      setDice2State((prev) => ({
        ...prev,
        rotation: getDiceRotation(dice2),
        position: { x: 40, y: 0 },
        scale: 1,
      }));

      return;
    }

    let time = 0;
    const duration = 1.2; // Rolling duration in seconds
    const bounces = 6;
    let bounceIndex = 0;

    const animate = () => {
      time += 0.016; // ~60fps
      const progress = Math.min(time / duration, 1);

      // Easing function for deceleration
      const easeOut = 1 - Math.pow(1 - progress, 3);

      // Bouncing physics
      const bouncePhase = (progress * bounces) % 1;
      const bounceHeight = Math.sin(bouncePhase * Math.PI) * (1 - easeOut) * 80;

      // Dice 1 (left side)
      const dice1X = -60 + progress * 40;
      const dice1Y = -120 + bounceHeight;
      const dice1RotX = Math.random() * 720 + progress * 360;
      const dice1RotY = Math.random() * 720 + progress * 360;
      const dice1RotZ = Math.random() * 720 + progress * 180;

      setDice1State({
        position: { x: dice1X, y: dice1Y },
        rotation: { x: dice1RotX, y: dice1RotY, z: dice1RotZ },
        scale: 1 - bounceHeight / 400,
      });

      // Dice 2 (right side)
      const dice2X = 60 - progress * 40;
      const dice2Y = -120 + bounceHeight;
      const dice2RotX = Math.random() * 720 - progress * 360;
      const dice2RotY = Math.random() * 720 - progress * 360;
      const dice2RotZ = Math.random() * 720 - progress * 180;

      setDice2State({
        position: { x: dice2X, y: dice2Y },
        rotation: { x: dice2RotX, y: dice2RotY, z: dice2RotZ },
        scale: 1 - bounceHeight / 400,
      });

      if (progress < 1) {
        animationRef.current = setTimeout(animate, 16);
      } else {
        // Final state
        setDice1State({
          position: { x: -40, y: 0 },
          rotation: getDiceRotation(dice1),
          scale: 1,
        });

        setDice2State({
          position: { x: 40, y: 0 },
          rotation: getDiceRotation(dice2),
          scale: 1,
        });
      }
    };

    animationRef.current = setTimeout(animate, 16);

    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current);
      }
    };
  }, [isRolling, dice1, dice2]);

  return (
    <div className="relative w-full h-80 flex items-center justify-center perspective">
      {/* Dice 1 */}
      <motion.div
        className="absolute"
        style={{
          perspective: "1200px",
          transformStyle: "preserve-3d",
        }}
        animate={{
          x: dice1State.position.x,
          y: dice1State.position.y,
          rotateX: dice1State.rotation.x,
          rotateY: dice1State.rotation.y,
          rotateZ: dice1State.rotation.z,
          scale: dice1State.scale,
        }}
        transition={{
          duration: 0.016,
          ease: "linear",
        }}
      >
        <DiceCube number={dice1} />
      </motion.div>

      {/* Dice 2 */}
      <motion.div
        className="absolute"
        style={{
          perspective: "1200px",
          transformStyle: "preserve-3d",
        }}
        animate={{
          x: dice2State.position.x,
          y: dice2State.position.y,
          rotateX: dice2State.rotation.x,
          rotateY: dice2State.rotation.y,
          rotateZ: dice2State.rotation.z,
          scale: dice2State.scale,
        }}
        transition={{
          duration: 0.016,
          ease: "linear",
        }}
      >
        <DiceCube number={dice2} />
      </motion.div>

      {/* Landing surface with shadow */}
      <div className="absolute bottom-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400/40 to-transparent rounded-full blur-md" />

      {/* Dynamic shadow */}
      <motion.div
        className="absolute bottom-0 w-40 h-12 bg-black/20 rounded-full blur-2xl"
        animate={{
          scaleX: isRolling ? 0.6 : 1,
          opacity: isRolling ? 0.2 : 0.4,
        }}
        transition={{ duration: 0.016 }}
      />

      {/* Particle effects during rolling */}
      {isRolling && (
        <>
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-1 h-1 bg-yellow-400/60 rounded-full"
              initial={{
                x: Math.random() * 100 - 50,
                y: Math.random() * 100 - 50,
                opacity: 1,
              }}
              animate={{
                x: Math.random() * 200 - 100,
                y: Math.random() * 200 - 100,
                opacity: 0,
              }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
              }}
            />
          ))}
        </>
      )}
    </div>
  );
}

/**
 * 3D Dice cube with proper perspective
 */
function DiceCube({ number }: { number: number }) {
  const dotPositions: { [key: number]: string } = {
    1: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
    2: "top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2",
    3: "top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2",
    5: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
    7: "top-3/4 left-1/4 -translate-x-1/2 -translate-y-1/2",
    8: "top-3/4 left-1/2 -translate-x-1/2 -translate-y-1/2",
    9: "top-3/4 right-1/4 translate-x-1/2 -translate-y-1/2",
  };

  const faces = [
    { dots: [5], label: "1" },
    { dots: [1, 9], label: "2" },
    { dots: [1, 5, 9], label: "3" },
    { dots: [1, 3, 7, 9], label: "4" },
    { dots: [1, 3, 5, 7, 9], label: "5" },
    { dots: [1, 2, 3, 7, 8, 9], label: "6" },
  ];

  const face = faces[number - 1];

  return (
    <div
      className="relative w-24 h-24 bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-xl border-2 border-gray-400 shadow-2xl"
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {/* Dice dots */}
      {face.dots.map((dotPos, idx) => (
        <div
          key={idx}
          className={`absolute w-2.5 h-2.5 bg-gray-900 rounded-full shadow-md ${dotPositions[dotPos]}`}
        />
      ))}

      {/* 3D depth - right face */}
      <div
        className="absolute top-0 left-full w-6 h-24 bg-gradient-to-r from-gray-200 to-gray-400 rounded-r-xl shadow-lg"
        style={{
          transform: "rotateY(90deg)",
          transformOrigin: "left center",
        }}
      />

      {/* 3D depth - bottom face */}
      <div
        className="absolute top-full left-0 w-24 h-6 bg-gradient-to-b from-gray-300 to-gray-500 rounded-b-xl shadow-lg"
        style={{
          transform: "rotateX(90deg)",
          transformOrigin: "top center",
        }}
      />

      {/* Shine/highlight effect */}
      <div className="absolute top-2 left-2 w-4 h-4 bg-white/70 rounded-full blur-sm" />

      {/* Edge highlights */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-white/50 via-white/30 to-transparent rounded-t-xl" />
      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-white/50 via-white/20 to-transparent rounded-l-xl" />
    </div>
  );
}

/**
 * Get rotation angles for dice number
 */
function getDiceRotation(number: number) {
  const rotations: { [key: number]: { x: number; y: number; z: number } } = {
    1: { x: 0, y: 0, z: 0 },
    2: { x: 0, y: 90, z: 0 },
    3: { x: 0, y: 0, z: 90 },
    4: { x: 0, y: 0, z: -90 },
    5: { x: 0, y: -90, z: 0 },
    6: { x: 180, y: 0, z: 0 },
  };
  return rotations[number] || { x: 0, y: 0, z: 0 };
}

/**
 * Compact dice display for game board (non-rolling state)
 */
export function CompactDice({ number }: { number: number }) {
  const dotPositions: { [key: number]: string } = {
    1: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
    2: "top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2",
    3: "top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2",
    5: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
    7: "top-3/4 left-1/4 -translate-x-1/2 -translate-y-1/2",
    8: "top-3/4 left-1/2 -translate-x-1/2 -translate-y-1/2",
    9: "top-3/4 right-1/4 translate-x-1/2 -translate-y-1/2",
  };

  const faces = [
    { dots: [5] },
    { dots: [1, 9] },
    { dots: [1, 5, 9] },
    { dots: [1, 3, 7, 9] },
    { dots: [1, 3, 5, 7, 9] },
    { dots: [1, 2, 3, 7, 8, 9] },
  ];

  const face = faces[number - 1];

  return (
    <div className="relative w-16 h-16 bg-gradient-to-br from-white to-gray-100 rounded-lg border-2 border-gray-300 shadow-lg">
      {face.dots.map((dotPos, idx) => (
        <div
          key={idx}
          className={`absolute w-1.5 h-1.5 bg-gray-800 rounded-full ${dotPositions[dotPos]}`}
        />
      ))}
      <div className="absolute top-1 left-1 w-2 h-2 bg-white/60 rounded-full blur-sm" />
    </div>
  );
}
