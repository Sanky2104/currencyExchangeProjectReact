import React from 'react'

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-6">
      <div className="max-w-7xl mx-auto px-6 text-center space-y-2">
        <p className="text-sm">
          &copy; <span className="text-gray-200 font-medium">Sans&amp;Bo</span>
        </p>
        <p className="text-sm">
          Crafted with <span className="text-red-500 mx-1">❤️</span> and{' '}
          <span className="text-blue-400 font-semibold">React</span>
        </p>
      </div>
    </footer>
  )
}

export default Footer
