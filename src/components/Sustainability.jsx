const Sustainability = () => {
  const features = [
    {
      icon: "🌞",
      title: "Solar-Powered Farms",
      description: "100% renewable energy for all farm operations, reducing carbon footprint significantly"
    },
    {
      icon: "♻️",
      title: "Gobar Gas Systems",
      description: "Converting animal waste into clean energy for sustainable farm management"
    },
    {
      icon: "❤️",
      title: "Cruelty-Free Care",
      description: "Ethical treatment of animals with love, proper shelter, and natural feeding"
    },
    {
      icon: "🌱",
      title: "Eco-Friendly Packaging",
      description: "Biodegradable and recyclable packaging materials for all our products"
    },
    {
      icon: "💧",
      title: "Water Conservation",
      description: "Advanced water recycling systems and rainwater harvesting"
    },
    {
      icon: "🌿",
      title: "Organic Feed",
      description: "Chemical-free, nutritious feed for healthy and happy animals"
    }
  ];

  return (
    <section id="sustainability" className="py-20 bg-green-50">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            <span className="text-green-600">Sustainability</span> & Animal <span className="text-gold-600">Welfare</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            We believe that healthy animals and a healthy environment are essential for producing pure, nutritious milk. 
            Our commitment to sustainability goes beyond business - it's our responsibility to future generations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg card-hover text-center animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-5xl mb-4 animate-float">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Statistics */}
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">Our Environmental Impact</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">100%</div>
              <div className="text-sm text-gray-600">Renewable Energy</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">50%</div>
              <div className="text-sm text-gray-600">Water Savings</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gold-600 mb-2">Zero</div>
              <div className="text-sm text-gray-600">Chemical Waste</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">95%</div>
              <div className="text-sm text-gray-600">Waste Recycling</div>
            </div>
          </div>
        </div>

        {/* Philosophy */}
        <div className="mt-16 text-center">
          <blockquote className="text-2xl md:text-3xl italic text-gray-700 max-w-4xl mx-auto">
            "Healthy animals produce healthy milk. Happy animals produce the best milk. 
            This is our philosophy that guides every decision we make."
          </blockquote>
          <cite className="block mt-4 text-gold-600 font-semibold">- Anand Foods Team</cite>
        </div>
      </div>
    </section>
  );
};

export default Sustainability;