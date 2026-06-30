import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function HowToPlay() {
  const [, setLocation] = useLocation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const sections = [
    {
      title: "🎮 Game Setup",
      content:
        "Select 2-8 players and choose unique tokens for each player. Each player starts with $1,500 and their token is placed on GO.",
    },
    {
      title: "🎲 Rolling Dice",
      content:
        "On your turn, click ROLL DICE. Move your token forward by the total number shown on both dice. If you roll doubles, you get another turn!",
    },
    {
      title: "🏠 Buying Properties",
      content:
        "When you land on an unowned property, you can buy it for the listed price. If you don't buy it, it goes to auction (in this version, it stays available).",
    },
    {
      title: "💰 Paying Rent",
      content:
        "When you land on a property owned by another player, you must pay them rent. The rent amount depends on the property and any houses/hotels on it.",
    },
    {
      title: "🏗️ Building Houses & Hotels",
      content:
        "Once you own all properties of the same color, you can build houses to increase rent. Build 5 houses to upgrade to a hotel.",
    },
    {
      title: "🃏 Special Squares",
      content:
        "GO: Collect $200 when you pass or land here. FREE PARKING: Safe space, nothing happens. GO TO JAIL: Move to Jail. JAIL: Pay $50 or roll doubles to leave.",
    },
    {
      title: "🎴 Chance & Community Chest",
      content:
        "Draw a card when you land on these squares. Cards can move you, give/take money, or send you to jail.",
    },
    {
      title: "💔 Bankruptcy",
      content:
        "If you can't pay rent or taxes, you're eliminated. Your properties return to the bank. Last player standing wins!",
    },
    {
      title: "🏆 Victory",
      content:
        "Win by being the last player with money remaining. Your total wealth includes cash, properties, and buildings.",
    },
  ];

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/10 to-transparent" />
      </div>

      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4 py-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500 mb-4">
            HOW TO PLAY
          </h1>
          <p className="text-gray-300 text-lg">
            Master the rules of Monopoly Business Game
          </p>
        </motion.div>

        {/* Rules sections */}
        <div className="grid gap-6 mb-12">
          {sections.map((section, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="bg-slate-800/50 backdrop-blur-md border border-yellow-400/30 rounded-xl p-6 hover:border-yellow-400/60 transition-all"
            >
              <h2 className="text-2xl font-bold text-yellow-300 mb-3">
                {section.title}
              </h2>
              <p className="text-gray-300 leading-relaxed">{section.content}</p>
            </motion.div>
          ))}
        </div>

        {/* Tips section */}
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-r from-yellow-400/20 to-yellow-500/20 border border-yellow-400/50 rounded-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-yellow-300 mb-6">💡 Pro Tips</h2>
          <ul className="space-y-4 text-gray-300">
            <li className="flex gap-3">
              <span className="text-yellow-400">✓</span>
              <span>
                Prioritize buying properties early to build a monopoly and increase
                rent income.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-yellow-400">✓</span>
              <span>
                Build houses strategically on high-traffic properties like orange and
                red.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-yellow-400">✓</span>
              <span>
                Keep cash reserves to pay rent and survive unexpected expenses.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-yellow-400">✓</span>
              <span>
                Negotiate trades with other players to complete color sets faster.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-yellow-400">✓</span>
              <span>
                Avoid landing on expensive properties by managing your dice rolls
                strategically.
              </span>
            </li>
          </ul>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            onClick={() => setLocation("/")}
            className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-slate-900 font-bold rounded-lg shadow-lg text-lg"
          >
            Back to Home
          </Button>
          <Button
            onClick={() => setLocation("/setup")}
            className="px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold rounded-lg shadow-lg text-lg"
          >
            Start Playing
          </Button>
        </motion.div>
      </motion.div>

      {/* Glassmorphism effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-300/5 rounded-full blur-3xl" />
      </div>
    </div>
  );
}
