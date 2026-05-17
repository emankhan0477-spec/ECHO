import { motion } from "framer-motion"

function CompanionCard({
  name,
  role,
  description,
  glow,
}) {
  return (
    <motion.div
      whileHover={{
        scale: 1.03,
      }}

      className="relative w-[320px] p-8 rounded-3xl
      border border-white/10 backdrop-blur-xl
      bg-white/5 overflow-hidden cursor-pointer"
    >
      {/* Glow */}
      <div
        className={`absolute inset-0 opacity-20 blur-3xl ${glow}`}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Avatar Circle */}
        <div
          className={`w-24 h-24 rounded-full ${glow}
          flex items-center justify-center text-3xl font-bold`}
        >
          {name[0]}
        </div>

        {/* Name */}
        <h2
          className="mt-6 text-3xl font-bold
          font-[Space_Grotesk]"
        >
          {name}
        </h2>

        {/* Role */}
        <p className="mt-2 text-sm text-gray-400">
          {role}
        </p>

        {/* Description */}
        <p className="mt-6 text-gray-300 leading-relaxed">
          {description}
        </p>

        {/* Button */}
        <button
          className="mt-8 w-full py-3 rounded-2xl
          bg-white/10 hover:bg-white/20
          transition-all duration-300"
        >
          Select Companion
        </button>
      </div>
    </motion.div>
  )
}

export default CompanionCard