import { useState, useEffect } from 'react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const testimonials = [
    {
      type: "Customer",
      name: "Priya Sharma",
      location: "Mumbai",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
      text: "The difference in taste is incredible! My children love the rich, creamy buffalo milk. Knowing it's completely pure gives me peace of mind as a mother.",
      rating: 5
    },
    {
      type: "Investor",
      name: "Rajesh Patel",
      location: "Gujarat",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150",
      text: "Best investment decision I've made! Regular monthly returns of ₹10,000 for the past 2 years. The transparency and communication is excellent.",
      rating: 5
    },
    {
      type: "Agent",
      name: "Meera Reddy",
      location: "Hyderabad",
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150",
      text: "Working as an AmruthDhan agent has been life-changing. I earn ₹25,000 for each investor I bring, and the support team is always helpful.",
      rating: 5
    },
    {
      type: "Customer",
      name: "Ankit Gupta",
      location: "Delhi",
      image: "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=150",
      text: "Finally found milk that doesn't upset my stomach! The purity and freshness is unmatched. Home delivery is always on time.",
      rating: 5
    },
    {
      type: "Farmer Partner",
      name: "Ramesh Kumar",
      location: "Punjab",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150",
      text: "AmruthDhan treats our animals with love and respect. The ethical practices and fair pricing have improved our livelihood significantly.",
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-white">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            What People <span className="text-gold-600">Say</span> About Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real experiences from our customers, investors, agents, and farming partners across India.
          </p>
        </div>

        <div className="relative">
          {/* Main Testimonial */}
          <div className="bg-gradient-to-br from-gold-50 to-green-50 p-8 md:p-12 rounded-2xl shadow-lg mb-8 transition-all duration-500">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-center">
              {/* Avatar and Info */}
              <div className="text-center md:text-left">
                <img 
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-20 h-20 rounded-full mx-auto md:mx-0 mb-4 object-cover"
                />
                <div>
                  <h4 className="text-lg font-bold text-gray-800">{testimonials[currentIndex].name}</h4>
                  <p className="text-gray-600">{testimonials[currentIndex].location}</p>
                  <span className="inline-block bg-gold-100 text-gold-600 text-xs font-semibold px-3 py-1 rounded-full mt-2">
                    {testimonials[currentIndex].type}
                  </span>
                </div>
              </div>

              {/* Testimonial Content */}
              <div className="md:col-span-3">
                <div className="flex mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <span key={i} className="text-gold-500 text-xl">★</span>
                  ))}
                </div>
                <blockquote className="text-lg md:text-xl text-gray-700 italic leading-relaxed">
                  "{testimonials[currentIndex].text}"
                </blockquote>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            {/* Previous Button */}
            <button 
              onClick={prevSlide}
              className="bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-gold-500' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            {/* Next Button */}
            <button 
              onClick={nextSlide}
              className="bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Testimonial Cards Preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-all duration-300">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h5 className="font-semibold text-gray-800">{testimonial.name}</h5>
                    <p className="text-sm text-gray-600">{testimonial.type}</p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {testimonial.text.substring(0, 100)}...
                </p>
                <div className="flex mt-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-gold-500 text-sm">★</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;