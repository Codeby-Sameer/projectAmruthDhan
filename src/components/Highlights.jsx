const Highlights = () => {
  const highlights = [
    {
      icon: "🥛",
      title: "100% Pure Buffalo Milk",
      description: "No mixing, no dilution, just pure buffalo milk in its natural form"
    },
    {
      icon: "🚫",
      title: "No Chemicals",
      description: "Zero preservatives, additives, or artificial substances"
    },
    {
      icon: "🚚",
      title: "Farm-to-Home Freshness",
      description: "Direct delivery from our farms to your doorstep"
    },
    {
      icon: "❤️",
      title: "Cruelty-Free Practices",
      description: "Ethical animal care with love and respect for our buffaloes"
    },
    {
      icon: "💰",
      title: "Reliable Income Opportunities",
      description: "Join as investor or agent for steady monthly returns"
    }
  ];

  return (
    <section className="py-20 bg-green-50">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Why Choose <span className="text-gold-600">AmruthDhan</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the difference of pure, authentic buffalo milk with our commitment to quality, ethics, and sustainability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {highlights.map((highlight, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg card-hover text-center animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-5xl mb-4 animate-float">
                {highlight.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                {highlight.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;