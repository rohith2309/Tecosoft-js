import React from 'react'

const FutureSection = () => {
  const benefits = [
    'Predict disruptions before they happen',
    'Automate complex processes and reduce costs',
    'Scale AI-driven decision-making across your enterprise'
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Text Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Re-imagining the Future with{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Real-Time Digital Twins
              </span>
            </h2>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Tecosoft Digital Twins go beyond simulations to unlock operational efficiency, 
              real-time automation, and business growth across various industries. Experience 
              the future of intelligent operations today.
            </p>
            
            <ul className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start">
                  <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-lg">{benefit}</span>
                </li>
              ))}
            </ul>
            
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full text-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
              Learn More About Our Technology
            </button>
          </div>

          {/* Right Side - Visual Representation */}
          <div className="relative">
            {/* Factory Background */}
            <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 h-96 overflow-hidden">
              {/* Factory Elements */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gray-700 rounded-t-3xl">
                {/* Conveyor Belt */}
                <div className="absolute bottom-4 left-4 right-4 h-2 bg-gray-500 rounded-full"></div>
                <div className="absolute bottom-6 left-4 right-4 h-2 bg-gray-500 rounded-full"></div>
                
                {/* Robot Arms */}
                <div className="absolute bottom-8 left-8 w-1 h-16 bg-blue-500 rounded-full"></div>
                <div className="absolute bottom-8 left-8 w-16 h-1 bg-blue-500 rounded-full origin-left transform rotate-45"></div>
                
                <div className="absolute bottom-8 right-8 w-1 h-16 bg-purple-500 rounded-full"></div>
                <div className="absolute bottom-8 right-8 w-16 h-1 bg-purple-500 rounded-full origin-left transform -rotate-45"></div>
              </div>
              
              {/* Digital Twin Hologram */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <div className="text-center text-white mb-4">
                    <div className="text-2xl font-bold mb-2">DIGITAL TWIN</div>
                    <div className="text-sm opacity-80">Real-time Monitoring</div>
                  </div>
                  
                  {/* Data Points */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="w-8 h-8 bg-blue-500/50 rounded-full mx-auto mb-2 flex items-center justify-center">
                        <span className="text-xs">⚙️</span>
                      </div>
                      <div className="text-xs text-white/80">Status</div>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-green-500/50 rounded-full mx-auto mb-2 flex items-center justify-center">
                        <span className="text-xs">📊</span>
                      </div>
                      <div className="text-xs text-white/80">Data</div>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-purple-500/50 rounded-full mx-auto mb-2 flex items-center justify-center">
                        <span className="text-xs">🔗</span>
                      </div>
                      <div className="text-xs text-white/80">Network</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute top-4 left-4 w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
              <div className="absolute top-8 right-8 w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-1000"></div>
              <div className="absolute bottom-20 left-1/4 w-2 h-2 bg-green-400 rounded-full animate-pulse delay-500"></div>
            </div>
            
            {/* People Observing */}
            <div className="absolute -bottom-4 -left-4 flex space-x-2">
              <div className="w-12 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">👨‍💼</span>
              </div>
              <div className="w-12 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">👩‍💼</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FutureSection
