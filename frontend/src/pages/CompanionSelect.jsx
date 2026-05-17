import CompanionCard from "../components/CompanionCard"

function CompanionSelect() {
  return (
    <div className="relative min-h-screen bg-[#0B0F1A] text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600 opacity-20 blur-[120px] rounded-full top-[-100px] left-[-100px]" />

      <div className="absolute w-[500px] h-[500px] bg-cyan-500 opacity-20 blur-[120px] rounded-full bottom-[-100px] right-[-100px]" />

      {/* Content */}
      <div className="relative z-10 px-8 py-32">

        {/* Heading */}
        <div className="text-center">
          <h1
            className="text-6xl font-bold
            font-[Space_Grotesk]"
          >
            Choose Your Companion
          </h1>

          <p className="mt-6 text-gray-400 text-lg">
            Every companion has a unique personality,
            emotional style, and conversational behavior.
          </p>
        </div>

        {/* Cards */}
        <div
          className="mt-20 flex flex-wrap
          justify-center gap-10"
        >
          {/* NOVA */}
          <CompanionCard
            name="NOVA"
            role="Emotional Support AI"
            description="Calm, empathetic, emotionally aware, and deeply supportive during conversations."
            glow="bg-purple-500"
          />

          {/* AXIS */}
          <CompanionCard
            name="AXIS"
            role="Productivity Intelligence"
            description="Focused, strategic, intelligent, and optimized for productivity and growth."
            glow="bg-cyan-500"
          />

          {/* LUNA */}
          <CompanionCard
            name="LUNA"
            role="Creative Companion"
            description="Playful, expressive, artistic, energetic, and emotionally vibrant."
            glow="bg-pink-500"
          />
        </div>
      </div>
    </div>
  )
}

export default CompanionSelect