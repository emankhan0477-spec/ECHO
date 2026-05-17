function GlowButton({ text }) {
  return (
    <button
      className="px-8 py-4 rounded-2xl
      bg-[#6C63FF] text-white font-medium text-lg
      shadow-[0_0_30px_rgba(108,99,255,0.6)]
      hover:scale-105 transition-all duration-300"
    >
      {text}
    </button>
  )
}

export default GlowButton