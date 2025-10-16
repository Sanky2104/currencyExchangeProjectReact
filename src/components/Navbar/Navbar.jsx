import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-gray-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Navigation Links */}
        <div className="space-x-6">
          <Link
            to="/home"
            className="text-gray-300 hover:text-white transition-colors duration-300 font-medium"
          >
            Home
          </Link>
          <Link
            to="/get-started"
            className="text-gray-300 hover:text-white transition-colors duration-300 font-medium"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
