import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav
      className="fixed top-0 left-0 w-full z-50
      backdrop-blur-xl bg-white/5 border-b border-white/10"
    >
      <div
        className="max-w-7xl mx-auto
        px-6 py-4 flex items-center justify-between"
      >
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-wide font-[Space_Grotesk]"
        >
          ECHO
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-8 text-sm text-gray-300">
          <Link to="/">Home</Link>

          <Link to="/companion">
            Companion
          </Link>

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/chat">
            Chat
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar