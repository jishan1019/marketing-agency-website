function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: "29",
      period: "month",
      features: [
        "Access to gym equipment",
        "Locker room access",
        "Free WiFi",
        "Mobile app access",
        "1 guest pass per month"
      ],
      color: "from-gray-600 to-gray-700",
      popular: false
    },
    {
      name: "Pro",
      price: "59",
      period: "month",
      features: [
        "Everything in Basic",
        "Unlimited group classes",
        "Personal training session monthly",
        "Nutrition consultation",
        "Free protein shake daily",
        "3 guest passes per month"
      ],
      color: "from-red-600 to-orange-600",
      popular: true
    },
    {
      name: "Elite",
      price: "99",
      period: "month",
      features: [
        "Everything in Pro",
        "Unlimited personal training",
        "Custom meal plans",
        "Recovery & spa access",
        "Priority class booking",
        "Unlimited guest passes",
        "Free merchandise"
      ],
      color: "from-purple-600 to-pink-600",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Membership Plans
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the perfect plan for your fitness journey
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative bg-white rounded-2xl shadow-xl border-2 ${plan.popular ? 'border-red-600 transform scale-105' : 'border-gray-200'} overflow-hidden transition-all duration-300 hover:shadow-2xl`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-red-600 to-orange-600 text-white px-4 py-1 text-sm font-bold rounded-bl-lg">
                  MOST POPULAR
                </div>
              )}
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <div className="mb-6">
                  <span className="text-5xl font-bold text-gray-900">${plan.price}</span>
                  <span className="text-gray-600">/{plan.period}</span>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 rounded-lg font-bold text-white bg-gradient-to-r ${plan.color} hover:shadow-lg transform hover:scale-105 transition-all duration-200`}>
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            All plans include a 7-day free trial. No credit card required.
          </p>
          <button className="text-red-600 font-semibold hover:text-red-700 transition-colors duration-200">
            Compare all features →
          </button>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
