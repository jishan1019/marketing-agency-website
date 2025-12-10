import { useState } from 'react';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-orange-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-2xl font-bold text-gray-900">FitZone</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-red-600 transition-colors duration-200 font-medium">Home</a>
            <a href="#services" className="text-gray-700 hover:text-red-600 transition-colors duration-200 font-medium">Services</a>
            <a href="#pricing" className="text-gray-700 hover:text-red-600 transition-colors duration-200 font-medium">Pricing</a>
            <a href="#trainers" className="text-gray-700 hover:text-red-600 transition-colors duration-200 font-medium">Trainers</a>
            <a href="#contact" className="text-gray-700 hover:text-red-600 transition-colors duration-200 font-medium">Contact</a>
            <button className="px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200">
              Join Now
            </button>
          </div>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-red-600 transition-colors duration-200 font-medium">Home</a>
              <a href="#services" className="text-gray-700 hover:text-red-600 transition-colors duration-200 font-medium">Services</a>
              <a href="#pricing" className="text-gray-700 hover:text-red-600 transition-colors duration-200 font-medium">Pricing</a>
              <a href="#trainers" className="text-gray-700 hover:text-red-600 transition-colors duration-200 font-medium">Trainers</a>
              <a href="#contact" className="text-gray-700 hover:text-red-600 transition-colors duration-200 font-medium">Contact</a>
              <button className="px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-200">
                Join Now
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;
