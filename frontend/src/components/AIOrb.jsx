import { motion } from "framer-motion"

function AIOrb() {
  return (
    <motion.div
      animate={{
        scale: [1, 1.08, 1],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
      }}
      className="relative w-56 h-56 rounded-full
      bg-gradient-to-r from-cyan-400 to-purple-500
      shadow-[0_0_120px_rgba(108,99,255,0.8)]"
    >
      {/* Inner dark core */}
      <div className="absolute inset-4 rounded-full bg-[#0B0F1A]" />

      {/* Inner glow */}
      <div
        className="absolute inset-10 rounded-full
        bg-gradient-to-r from-cyan-300 to-purple-400
        opacity-80 animate-pulse"
      />
    </motion.div>
  )
}

export default AIOrb