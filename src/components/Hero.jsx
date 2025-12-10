function Hero() {
  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-8">
            <div className="inline-block px-4 py-2 bg-red-600 bg-opacity-20 backdrop-blur-sm rounded-full text-sm font-semibold border border-red-500">
              Transform Your Body & Mind
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Build Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                Best Self
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-xl">
              State-of-the-art equipment, expert trainers, and a community that pushes you to achieve your fitness goals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold rounded-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-200">
                Start Free Trial
              </button>
              <button className="px-8 py-4 bg-white bg-opacity-10 backdrop-blur-sm text-white font-bold rounded-lg border-2 border-white border-opacity-20 hover:bg-opacity-20 transform hover:scale-105 transition-all duration-200">
                View Classes
              </button>
            </div>

            <div className="flex flex-wrap gap-8 pt-8">
              <div>
                <div className="text-4xl font-bold text-white">500+</div>
                <div className="text-gray-400">Active Members</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white">50+</div>
                <div className="text-gray-400">Expert Trainers</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white">100+</div>
                <div className="text-gray-400">Classes Weekly</div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-orange-600 rounded-3xl transform rotate-6 opacity-20"></div>
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 shadow-2xl border border-gray-700">
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-gray-700 bg-opacity-50 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-white font-semibold">Cardio Blast</div>
                        <div className="text-gray-400 text-sm">45 min session</div>
                      </div>
                    </div>
                    <div className="text-red-500 font-bold">6:00 AM</div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-700 bg-opacity-50 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-white font-semibold">Strength Training</div>
                        <div className="text-gray-400 text-sm">60 min session</div>
                      </div>
                    </div>
                    <div className="text-orange-500 font-bold">7:00 AM</div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-700 bg-opacity-50 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-yellow-600 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-white font-semibold">Yoga Flow</div>
                        <div className="text-gray-400 text-sm">50 min session</div>
                      </div>
                    </div>
                    <div className="text-yellow-500 font-bold">8:00 AM</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}

export default Hero;
