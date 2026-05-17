import { motion } from "framer-motion"

function ChatBubble({ sender, message }) {
  const isAI = sender === "ai"

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}

      className={`w-full flex ${
        isAI ? "justify-start" : "justify-end"
      }`}
    >
      <div
        className={`max-w-[75%] px-6 py-4 rounded-3xl
        backdrop-blur-xl border border-white/10
        ${
          isAI
            ? "bg-white/10 text-white"
            : "bg-[#6C63FF] text-white"
        }`}
      >
        <p className="leading-relaxed">
          {message}
        </p>
      </div>
    </motion.div>
  )
}

export default ChatBubble