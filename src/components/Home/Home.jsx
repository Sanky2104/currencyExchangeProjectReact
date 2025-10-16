import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-gray-200">
      {/* Assuming Navbar is outside this component */}

      {/* Main content grows to fill remaining space */}
      <main className="flex-grow flex items-center justify-center">
        <div className="max-w-5xl mx-auto px-6 text-center">
          {/* Hero Section */}
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Welcome to <span className="text-blue-400">Sans&Bo Exchange</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto mb-12">
            Convert currencies instantly and accurately. Track live exchange rates, explore global trends, and simplify your international transactions with our modern, secure, and user-friendly platform.
          </p>

          {/* Call-to-Action Button */}
          <div className="mb-16">
            <Link to="/get-started">
              <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-md font-medium transition-colors duration-300">
                Get Started
              </button>
            </Link>
          </div>

          {/* Feature Highlights */}
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition duration-300">
              <h3 className="text-lg font-semibold text-blue-400 mb-2">💱 Real-Time Rates</h3>
              <p className="text-gray-400 text-sm">
                Stay up-to-date with live currency conversions powered by reliable global data sources.
              </p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition duration-300">
              <h3 className="text-lg font-semibold text-blue-400 mb-2">🌍 Global Coverage</h3>
              <p className="text-gray-400 text-sm">
                Access exchange rates for over 150 currencies worldwide, including crypto and precious metals.
              </p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition duration-300">
              <h3 className="text-lg font-semibold text-blue-400 mb-2">🔒 Secure & Reliable</h3>
              <p className="text-gray-400 text-sm">
                Your data and transactions are protected with modern encryption and security protocols.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Assuming Footer is outside this component */}
    </div>
  )
}

export default Home