import { Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Chat from "./pages/Chat"
import Dashboard from "./pages/Dashboard"
import CompanionSelect from "./pages/CompanionSelect"

import Navbar from "./components/Navbar"

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/chat"
          element={<Chat />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/companion"
          element={<CompanionSelect />}
        />
      </Routes>
    </div>
  )
}

export default App