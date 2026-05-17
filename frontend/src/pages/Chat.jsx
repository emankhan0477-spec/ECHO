import { useState } from "react"
import ChatBubble from "../components/ChatBubble"

function Chat() {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      message: "Hello. I'm ECHO. How are you feeling today?",
    },
  ])

  const [input, setInput] = useState("")

  const handleSend = async () => {
    if (!input.trim()) return

    const currentInput = input

    // Add user message
    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        message: currentInput,
      },
    ])

    // Clear input
    setInput("")

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/chat",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            message: currentInput,
          }),
        }
      )

      const data = await response.json()

      // Add AI response
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          message: data.reply,
        },
      ])
    }

    catch (error) {
      console.error("ERROR:", error)

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          message:
            "Unable to connect to ECHO backend.",
        },
      ])
    }
  }

  return (
    <div className="relative min-h-screen bg-[#0B0F1A] text-white overflow-hidden flex flex-col">

      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600 opacity-20 blur-[120px] rounded-full top-[-100px] left-[-100px]" />

      <div className="absolute w-[400px] h-[400px] bg-cyan-500 opacity-20 blur-[120px] rounded-full bottom-[-100px] right-[-100px]" />

      {/* Messages */}
      <div className="relative z-20 flex-1 max-w-5xl w-full mx-auto px-6 pt-32 pb-40 overflow-y-auto">

        <div className="space-y-6">
          {messages.map((msg, index) => (
            <ChatBubble
              key={index}
              sender={msg.sender}
              message={msg.message}
            />
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="fixed bottom-0 left-0 w-full z-50 border-t border-white/10 bg-[#0B0F1A]/80 backdrop-blur-xl">

        <div className="max-w-5xl mx-auto px-6 py-6 flex items-center gap-4">

          {/* Input */}
          <input
            type="text"
            placeholder="Talk to ECHO..."
            value={input}
            onChange={(e) =>
              setInput(e.target.value)
            }

            className="flex-1 px-6 py-4 rounded-2xl bg-white/10 border border-white/10 outline-none text-white placeholder:text-gray-500"
          />

          {/* Send Button */}
          <button
            onClick={handleSend}

            className="px-8 py-4 rounded-2xl bg-[#6C63FF] hover:scale-105 transition-all duration-300"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  )
}

export default Chat