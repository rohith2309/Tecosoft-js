import React from 'react'

const DigitalTwinEngine = () => {
  const technologies = [
    { name: 'ERP', icon: '🏢', color: 'from-blue-500 to-blue-600' },
    { name: 'IoT', icon: '🔗', color: 'from-green-500 to-green-600' },
    { name: 'AI/ML', icon: '🤖', color: 'from-purple-500 to-purple-600' },
    { name: 'Cloud', icon: '☁️', color: 'from-indigo-500 to-indigo-600' },
    { name: 'Analytics', icon: '📊', color: 'from-red-500 to-red-600' },
    { name: 'Security', icon: '🔒', color: 'from-yellow-500 to-yellow-600' },
    { name: 'Edge', icon: '⚡', color: 'from-teal-500 to-teal-600' },
    { name: '01', icon: '🎯', color: 'from-pink-500 to-pink-600' }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Digital Twin Engine - Industry 4.0 Building Blocks
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Tecosoft's Digital Twin Engine is built on a strong foundation of Industry 4.0 technologies, 
            ensuring real-time intelligence and automation across industries.
          </p>
        </div>

        {/* Technology Grid */}
        <div className="relative mb-16">
          {/* Central Hub */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-2xl">
              <span className="text-white text-2xl font-bold">4.0</span>
            </div>
          </div>

          {/* Technology Nodes */}
          <div className="grid grid-cols-4 gap-8 max-w-4xl mx-auto">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="relative group"
                style={{
                  gridColumn: index < 4 ? index + 1 : index - 3,
                  gridRow: index < 4 ? 1 : 2
                }}
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${tech.color} rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110`}>
                  <span className="text-2xl">{tech.icon}</span>
                </div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2">
                  <span className="text-sm font-medium text-gray-700 bg-white px-2 py-1 rounded shadow-sm">
                    {tech.name}
                  </span>
                </div>
                
                {/* Connection Lines */}
                <div className="absolute top-1/2 left-1/2 w-px h-16 bg-gradient-to-b from-gray-300 to-transparent transform -translate-x-1/2 -translate-y-full"></div>
                <div className="absolute top-1/2 left-1/2 w-px h-16 bg-gradient-to-b from-transparent to-gray-300 transform -translate-x-1/2 translate-y-full"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Real-time Processing</h3>
            <p className="text-gray-600">Instant data processing and analysis for immediate insights</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Predictive Analytics</h3>
            <p className="text-gray-600">AI-powered forecasting and proactive decision making</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Enterprise Security</h3>
            <p className="text-gray-600">End-to-end cybersecurity and compliance solutions</p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full text-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
            Explore Our Industry 4.0 Tech Stack
          </button>
        </div>
      </div>
    </section>
  )
}

export default DigitalTwinEngine
