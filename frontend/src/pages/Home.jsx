import { motion } from "framer-motion"
import GlowButton from "../components/GlowButton"
import AIOrb from "../components/AIOrb"

function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0B0F1A] text-white flex flex-col items-center justify-center">

      {/* Background Glow 1 */}
      <div
        className="absolute w-[500px] h-[500px]
        bg-purple-600 opacity-20 blur-[120px]
        rounded-full top-[-100px] left-[-100px]"
      />

      {/* Background Glow 2 */}
      <div
        className="absolute w-[400px] h-[400px]
        bg-cyan-500 opacity-20 blur-[120px]
        rounded-full bottom-[-100px] right-[-100px]"
      />

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="z-10 flex flex-col items-center text-center px-6"
      >
        {/* AI Orb */}
        <AIOrb />

        {/* Heading */}
        <h1
          className="mt-14 text-7xl md:text-8xl
          font-bold tracking-wide font-[Space_Grotesk]"
        >
          ECHO
        </h1>

        {/* Description */}
        <p
          className="mt-6 text-gray-400
          max-w-2xl text-lg leading-relaxed"
        >
          An emotionally intelligent AI companion
          that listens, remembers, evolves,
          and understands your emotions.
        </p>

        {/* Button */}
        <div className="mt-10">
          <GlowButton text="Enter ECHO" />
        </div>
      </motion.div>
    </div>
  )
}

export default Home