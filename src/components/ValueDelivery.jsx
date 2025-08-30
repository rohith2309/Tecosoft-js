import React from 'react'

const ValueDelivery = () => {
  const industries = [
    {
      title: 'Manufacturing',
      description: 'Reduce machine downtime by 25% with predictive maintenance. Optimize production lines using real-time AI-driven analytics.',
      icon: (
        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
      ),
      stats: ['25% downtime reduction', 'Real-time monitoring', 'AI-driven optimization'],
      color: 'from-blue-500 to-purple-600'
    },
    {
      title: 'Supply Chain Logistics',
      description: 'Reduce operational costs by 15% through smart fleet management. Optimize supply chain flows using Digital Twin insights.',
      icon: (
        <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
        </div>
      ),
      stats: ['15% cost reduction', 'Smart fleet management', 'Optimized flows'],
      color: 'from-green-500 to-teal-600'
    },
    {
      title: 'Healthcare',
      description: 'Improve diagnostics accuracy by 20% with AI-driven patient Digital Twins. Enhance hospital workflow efficiency through real-time monitoring.',
      icon: (
        <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
      ),
      stats: ['20% accuracy improvement', 'AI-driven diagnostics', 'Real-time monitoring'],
      color: 'from-red-500 to-pink-600'
    },
    {
      title: 'Renewable Energy',
      description: 'Increase turbine efficiency by 18% with AI-powered simulations. Predict equipment failures before they happen.',
      icon: (
        <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
      ),
      stats: ['18% efficiency increase', 'AI-powered simulations', 'Predictive maintenance'],
      color: 'from-yellow-500 to-orange-600'
    }
  ]

  return (
    <section id="industries" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Value Delivery Points of Digital Twin (Across Industries)
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            How Tecosoft Digital Twins Drive Business Impact across Industries.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 group"
            >
              <div className="text-center mb-4">
                {industry.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                {industry.title}
              </h3>
              
              <p className="text-gray-600 text-sm mb-4 text-center leading-relaxed">
                {industry.description}
              </p>
              
              <ul className="space-y-2 mb-6">
                {industry.stats.map((stat, statIndex) => (
                  <li key={statIndex} className="flex items-center text-sm text-gray-700">
                    <div className={`w-2 h-2 bg-gradient-to-r ${industry.color} rounded-full mr-2 flex-shrink-0`}></div>
                    <span>{stat}</span>
                  </li>
                ))}
              </ul>
              
              <div className="text-center">
                <a 
                  href="#" 
                  className={`inline-flex items-center text-sm font-semibold bg-gradient-to-r ${industry.color} bg-clip-text text-transparent hover:underline transition-all duration-300 group-hover:scale-105`}
                >
                  Read More →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Stats */}
        <div className="mt-16 grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">25%</div>
            <div className="text-gray-600">Average Downtime Reduction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">15%</div>
            <div className="text-gray-600">Operational Cost Savings</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">20%</div>
            <div className="text-gray-600">Accuracy Improvement</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">18%</div>
            <div className="text-gray-600">Efficiency Increase</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ValueDelivery
