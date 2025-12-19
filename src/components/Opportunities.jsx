const Opportunities = () => {
  return (
    <section id="opportunities" className="py-20 bg-white">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            <span className="text-gold-600">Investment</span> & Partnership <span className="text-green-600">Opportunities</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Join our mission to revolutionize dairy farming while earning steady returns. 
            Multiple opportunities for investors, agents, and business partners.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* For Investors */}
          <div className="bg-gradient-to-br from-gold-50 to-gold-100 p-8 rounded-2xl shadow-lg card-hover">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white">💰</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800">For Investors</h3>
            </div>

            <div className="space-y-4 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-gold-600">₹5,00,000</div>
                <div className="text-sm text-gray-600">One-time Investment</div>
              </div>
              
              <div className="text-center border-t border-gold-200 pt-4">
                <div className="text-2xl font-bold text-green-600">₹10,000/month</div>
                <div className="text-sm text-gray-600">For 15 Years</div>
              </div>

              <div className="text-center border-t border-gold-200 pt-4">
                <div className="text-xl font-bold text-blue-600">₹5,00,000</div>
                <div className="text-sm text-gray-600">Principal Refund</div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-gray-700">
                <span className="w-2 h-2 bg-gold-500 rounded-full mr-3"></span>
                Total Return: ₹23,00,000
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <span className="w-2 h-2 bg-gold-500 rounded-full mr-3"></span>
                Guaranteed principal refund
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <span className="w-2 h-2 bg-gold-500 rounded-full mr-3"></span>
                No market risk
              </div>
            </div>

            <button className="w-full btn-primary">
              Become an Investor
            </button>
          </div>

          {/* For Agents */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl shadow-lg card-hover">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white">🤝</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800">For Agents</h3>
            </div>

            <div className="space-y-4 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">₹25,000</div>
                <div className="text-sm text-gray-600">Per Investor Referral</div>
              </div>
              
              <div className="text-center border-t border-green-200 pt-4">
                <div className="text-2xl font-bold text-gold-600">Ongoing Commission</div>
                <div className="text-sm text-gray-600">Monthly Income Stream</div>
              </div>

              <div className="text-center border-t border-green-200 pt-4">
                <div className="text-xl font-bold text-blue-600">Immediate</div>
                <div className="text-sm text-gray-600">Income Start</div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-gray-700">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                No investment required
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                Flexible working hours
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                Continuous support provided
              </div>
            </div>

            <button className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300">
              Partner with Us
            </button>
          </div>

          {/* For Society */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-lg card-hover">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white">🌱</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800">For Society</h3>
            </div>

            <div className="space-y-6 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-2">Ethical Impact</div>
                <p className="text-sm text-gray-600">Contributing to sustainable dairy ecosystem</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Cruelty-free animal care
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Eco-friendly operations
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Supporting local farmers
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Pure milk for families
              </div>
            </div>

            <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>

        {/* Investment Calculator */}
        <div className="bg-gray-50 p-8 rounded-2xl">
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">Investment Returns Calculator</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="text-3xl font-bold text-gold-600">1st Year</div>
              <div className="text-gray-600">₹1,20,000 returns</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="text-3xl font-bold text-green-600">5th Year</div>
              <div className="text-gray-600">₹6,00,000 returns</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="text-3xl font-bold text-blue-600">10th Year</div>
              <div className="text-gray-600">₹12,00,000 returns</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="text-3xl font-bold text-purple-600">15th Year</div>
              <div className="text-gray-600">₹23,00,000 total</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Opportunities;