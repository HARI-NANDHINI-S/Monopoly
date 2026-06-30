import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Dice3DProps {
  isRolling: boolean;
  result?: [number, number];
  onRollComplete?: () => void;
}

/**
 * Physics-based 3D dice component with realistic bouncing
 */
export function Dice3D({ isRolling, result, onRollComplete }: Dice3DProps) {
  const [dice1Rotation, setDice1Rotation] = useState({ x: 0, y: 0, z: 0 });
  const [dice2Rotation, setDice2Rotation] = useState({ x: 0, y: 0, z: 0 });
  const [dice1Position, setDice1Position] = useState({ x: 0, y: 0 });
  const [dice2Position, setDice2Position] = useState({ x: 0, y: 0 });

  // Map dice number to rotation angles
  const getDiceRotation = (number: number) => {
    const rotations: { [key: number]: { x: number; y: number; z: number } } = {
      1: { x: 0, y: 0, z: 0 },
      2: { x: 0, y: 90, z: 0 },
      3: { x: 0, y: 0, z: 90 },
      4: { x: 0, y: 0, z: -90 },
      5: { x: 0, y: -90, z: 0 },
      6: { x: 180, y: 0, z: 0 },
    };
    return rotations[number] || { x: 0, y: 0, z: 0 };
  };

  // Simulate physics-based bouncing
  useEffect(() => {
    if (!isRolling) return;

    let animationFrameId: number;
    let time = 0;
    const duration = 1.5; // 1.5 seconds for rolling
    const bounceCount = 8;

    const animate = () => {
      time += 0.016; // ~60fps
      const progress = Math.min(time / duration, 1);

      // Dice 1 rotation - continuous spinning
      setDice1Rotation({
        x: Math.random() * 720,
        y: Math.random() * 720,
        z: Math.random() * 720,
      });

      // Dice 2 rotation - continuous spinning
      setDice2Rotation({
        x: Math.random() * 720,
        y: Math.random() * 720,
        z: Math.random() * 720,
      });

      // Physics-based position with bouncing
      const bouncePhase = (progress * bounceCount) % 1;
      const bounceHeight = Math.sin(bouncePhase * Math.PI) * (1 - progress);

      // Dice 1 trajectory (left side)
      const dice1X = -80 + progress * 60;
      const dice1Y = -100 + bounceHeight * 150;
      setDice1Position({ x: dice1X, y: dice1Y });

      // Dice 2 trajectory (right side)
      const dice2X = 80 - progress * 60;
      const dice2Y = -100 + bounceHeight * 150;
      setDice2Position({ x: dice2X, y: dice2Y });

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        // Animation complete, set final rotation
        if (result) {
          setDice1Rotation(getDiceRotation(result[0]));
          setDice2Rotation(getDiceRotation(result[1]));
        }
        onRollComplete?.();
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isRolling, result, onRollComplete]);

  return (
    <div className="relative w-full h-96 flex items-center justify-center perspective">
      {/* Dice 1 */}
      <motion.div
        className="absolute"
        style={{
          perspective: "1000px",
          transformStyle: "preserve-3d",
        }}
        animate={{
          x: dice1Position.x,
          y: dice1Position.y,
          rotateX: dice1Rotation.x,
          rotateY: dice1Rotation.y,
          rotateZ: dice1Rotation.z,
        }}
        transition={{
          duration: 0.016,
          ease: "linear",
        }}
      >
        <Dice3DFace number={1} />
      </motion.div>

      {/* Dice 2 */}
      <motion.div
        className="absolute"
        style={{
          perspective: "1000px",
          transformStyle: "preserve-3d",
        }}
        animate={{
          x: dice2Position.x,
          y: dice2Position.y,
          rotateX: dice2Rotation.x,
          rotateY: dice2Rotation.y,
          rotateZ: dice2Rotation.z,
        }}
        transition={{
          duration: 0.016,
          ease: "linear",
        }}
      >
        <Dice3DFace number={2} />
      </motion.div>

      {/* Landing surface */}
      <div className="absolute bottom-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400/50 to-transparent rounded-full blur-md" />

      {/* Shadow effect */}
      <motion.div
        className="absolute bottom-0 w-32 h-8 bg-black/20 rounded-full blur-xl"
        animate={{
          scaleX: isRolling ? 0.8 : 1,
          opacity: isRolling ? 0.3 : 0.5,
        }}
      />
    </div>
  );
}

/**
 * Individual 3D dice face component
 */
function Dice3DFace({ number }: { number: number }) {
  const faces = [
    { dots: [5], label: "1" },
    { dots: [1, 9], label: "2" },
    { dots: [1, 5, 9], label: "3" },
    { dots: [1, 3, 7, 9], label: "4" },
    { dots: [1, 3, 5, 7, 9], label: "5" },
    { dots: [1, 2, 3, 7, 8, 9], label: "6" },
  ];

  const dotPositions: { [key: number]: string } = {
    1: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
    2: "top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2",
    3: "top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2",
    5: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
    7: "top-3/4 left-1/4 -translate-x-1/2 -translate-y-1/2",
    8: "top-3/4 left-1/2 -translate-x-1/2 -translate-y-1/2",
    9: "top-3/4 right-1/4 translate-x-1/2 -translate-y-1/2",
  };

  const face = faces[number - 1];

  return (
    <div
      className="relative w-20 h-20 bg-gradient-to-br from-white to-gray-100 rounded-lg border-2 border-gray-300 shadow-2xl"
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {/* Dice dots */}
      {face.dots.map((dotPos, idx) => (
        <div
          key={idx}
          className={`absolute w-2 h-2 bg-gray-800 rounded-full ${dotPositions[dotPos]}`}
        />
      ))}

      {/* 3D depth effect - right face */}
      <div
        className="absolute top-0 left-full w-4 h-20 bg-gradient-to-r from-gray-200 to-gray-300 rounded-r-lg"
        style={{
          transform: "rotateY(90deg)",
          transformOrigin: "left center",
        }}
      />

      {/* 3D depth effect - bottom face */}
      <div
        className="absolute top-full left-0 w-20 h-4 bg-gradient-to-b from-gray-200 to-gray-400 rounded-b-lg"
        style={{
          transform: "rotateX(90deg)",
          transformOrigin: "top center",
        }}
      />

      {/* Shine effect */}
      <div className="absolute top-1 left-1 w-3 h-3 bg-white/60 rounded-full blur-sm" />
    </div>
  );
}

/**
 * Enhanced dice display for game board
 */
export function EnhancedDiceDisplay({
  dice1,
  dice2,
  isRolling,
}: {
  dice1: number;
  dice2: number;
  isRolling: boolean;
}) {
  return (
    <div className="flex gap-6 items-center justify-center">
      <motion.div
        className="relative"
        animate={{
          rotateX: isRolling ? 720 : 0,
          rotateY: isRolling ? 720 : 0,
          rotateZ: isRolling ? 360 : 0,
        }}
        transition={{
          duration: isRolling ? 0.8 : 0.6,
          ease: "easeOut",
        }}
      >
        <SimpleDice number={dice1} />
      </motion.div>

      <motion.div
        className="relative"
        animate={{
          rotateX: isRolling ? 720 : 0,
          rotateY: isRolling ? 720 : 0,
          rotateZ: isRolling ? -360 : 0,
        }}
        transition={{
          duration: isRolling ? 0.8 : 0.6,
          ease: "easeOut",
        }}
      >
        <SimpleDice number={dice2} />
      </motion.div>
    </div>
  );
}

/**
 * Simple dice component for quick display
 */
function SimpleDice({ number }: { number: number }) {
  const faces = [
    { dots: [5] },
    { dots: [1, 9] },
    { dots: [1, 5, 9] },
    { dots: [1, 3, 7, 9] },
    { dots: [1, 3, 5, 7, 9] },
    { dots: [1, 2, 3, 7, 8, 9] },
  ];

  const dotPositions: { [key: number]: string } = {
    1: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
    2: "top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2",
    3: "top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2",
    5: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
    7: "top-3/4 left-1/4 -translate-x-1/2 -translate-y-1/2",
    8: "top-3/4 left-1/2 -translate-x-1/2 -translate-y-1/2",
    9: "top-3/4 right-1/4 translate-x-1/2 -translate-y-1/2",
  };

  const face = faces[number - 1];

  return (
    <div
      className="relative w-20 h-20 bg-gradient-to-br from-white to-gray-100 rounded-lg border-2 border-gray-300 shadow-2xl"
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {face.dots.map((dotPos, idx) => (
        <div
          key={idx}
          className={`absolute w-2 h-2 bg-gray-800 rounded-full ${dotPositions[dotPos]}`}
        />
      ))}
      <div className="absolute top-1 left-1 w-3 h-3 bg-white/60 rounded-full blur-sm" />
    </div>
  );
}
