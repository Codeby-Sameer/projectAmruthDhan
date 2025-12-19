import { useState } from 'react';

const Subscription = () => {
  const [selectedPlan, setSelectedPlan] = useState('daily');
  const [quantity, setQuantity] = useState(1);

  const plans = [
    {
      id: 'daily',
      name: 'Daily Fresh',
      description: 'Fresh milk delivered every morning',
      price: 80,
      unit: '1L',
      frequency: 'Daily',
      savings: 0,
      popular: false
    },
    {
      id: 'weekly',
      name: 'Weekly Plan',
      description: 'Weekly delivery with 5% savings',
      price: 532, // 7 * 80 * 0.95
      unit: '7L',
      frequency: 'Weekly',
      savings: 5,
      popular: true
    },
    {
      id: 'monthly',
      name: 'Monthly Plan',
      description: 'Monthly delivery with 10% savings',
      price: 2160, // 30 * 80 * 0.90
      unit: '30L',
      frequency: 'Monthly',
      savings: 10,
      popular: false
    }
  ];

  const deliveryTimes = [
    { time: '6:00 AM - 8:00 AM', label: 'Early Morning' },
    { time: '8:00 AM - 10:00 AM', label: 'Morning' },
    { time: '6:00 PM - 8:00 PM', label: 'Evening' }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            <span className="text-gold-600">Subscribe</span> & Save
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get fresh, pure buffalo milk delivered to your doorstep daily. 
            Choose from flexible plans that suit your family's needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Subscription Plans */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-8">Choose Your Plan</h3>
            
            <div className="space-y-4 mb-8">
              {plans.map((plan) => (
                <div 
                  key={plan.id}
                  className={`relative p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                    selectedPlan === plan.id 
                      ? 'bg-white shadow-xl ring-2 ring-gold-500' 
                      : 'bg-white/70 hover:bg-white hover:shadow-lg'
                  }`}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-gold-500 text-white text-sm font-semibold px-4 py-1 rounded-full">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <input 
                        type="radio" 
                        name="plan" 
                        checked={selectedPlan === plan.id}
                        onChange={() => setSelectedPlan(plan.id)}
                        className="w-5 h-5 text-gold-500 mr-4"
                      />
                      <div>
                        <h4 className="text-lg font-bold text-gray-800">{plan.name}</h4>
                        <p className="text-gray-600">{plan.description}</p>
                        <p className="text-sm text-green-600 font-semibold">
                          {plan.frequency} • {plan.unit}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-800">₹{plan.price}</div>
                      {plan.savings > 0 && (
                        <div className="text-green-600 text-sm font-semibold">
                          Save {plan.savings}%
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <label className="block text-lg font-semibold text-gray-800 mb-4">
                Quantity (in Liters)
              </label>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                >
                  -
                </button>
                <span className="text-2xl font-bold text-gray-800 w-16 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Delivery Time */}
            <div className="mb-8">
              <label className="block text-lg font-semibold text-gray-800 mb-4">
                Preferred Delivery Time
              </label>
              <div className="grid grid-cols-1 gap-3">
                {deliveryTimes.map((timeSlot, index) => (
                  <label key={index} className="flex items-center p-4 bg-white rounded-xl hover:shadow-lg cursor-pointer transition-all duration-300">
                    <input type="radio" name="delivery-time" className="w-4 h-4 text-gold-500 mr-4" />
                    <div>
                      <div className="font-semibold text-gray-800">{timeSlot.label}</div>
                      <div className="text-gray-600 text-sm">{timeSlot.time}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-8 h-fit">
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Plan:</span>
                  <span className="font-semibold">{plans.find(p => p.id === selectedPlan)?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Quantity:</span>
                  <span className="font-semibold">{quantity}L</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Frequency:</span>
                  <span className="font-semibold">{plans.find(p => p.id === selectedPlan)?.frequency}</span>
                </div>
                
                {plans.find(p => p.id === selectedPlan)?.savings > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Savings:</span>
                    <span className="font-semibold">
                      {plans.find(p => p.id === selectedPlan)?.savings}% OFF
                    </span>
                  </div>
                )}
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between text-xl font-bold">
                  <span>Total:</span>
                  <span className="text-gold-600">
                    ₹{(plans.find(p => p.id === selectedPlan)?.price || 0) * quantity}
                  </span>
                </div>
              </div>

              <button className="w-full btn-primary text-lg py-4 mb-4">
                Subscribe Now
              </button>
              
              <button className="w-full btn-secondary text-lg py-4">
                Try Sample First
              </button>

              <div className="mt-6 space-y-3 text-sm text-gray-600">
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  Cancel anytime, no questions asked
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  100% purity guarantee
                </div>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  Free delivery in your area
                </div>
              </div>
            </div>

            {/* Why Subscribe */}
            <div className="bg-gold-50 p-6 rounded-2xl mt-8">
              <h4 className="text-lg font-bold text-gray-800 mb-4">Why Subscribe?</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Never run out of fresh milk</li>
                <li>• Save money with subscription discounts</li>
                <li>• Skip the store, get doorstep delivery</li>
                <li>• Track your deliveries in real-time</li>
                <li>• Pause or modify anytime</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Subscription;