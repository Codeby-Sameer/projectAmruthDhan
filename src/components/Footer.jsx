const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-bold text-gold-400 mb-4">AmruthDhan</h3>
            <p className="text-gray-300 mb-6">
              The Gold Standard of Pure Buffalo Milk. Delivering freshness, transparency, 
              and authenticity to your home.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center hover:bg-gold-600 transition-colors">
                <span className="text-white font-bold">f</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center hover:bg-gold-600 transition-colors">
                <span className="text-white font-bold">IG</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center hover:bg-gold-600 transition-colors">
                <span className="text-white font-bold">T</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-300 hover:text-gold-400 transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-gold-400 transition-colors">About Us</a></li>
              <li><a href="#products" className="text-gray-300 hover:text-gold-400 transition-colors">Products</a></li>
              <li><a href="#opportunities" className="text-gray-300 hover:text-gold-400 transition-colors">Opportunities</a></li>
              <li><a href="#sustainability" className="text-gray-300 hover:text-gold-400 transition-colors">Sustainability</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-bold mb-6">Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-gold-400 transition-colors">Milk Subscription</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold-400 transition-colors">Investment Plans</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold-400 transition-colors">Agent Partnership</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold-400 transition-colors">Farm Visits</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold-400 transition-colors">Bulk Orders</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-bold mb-6">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <span className="text-gold-400 mr-3">📞</span>
                <span className="text-gray-300">+91 98765 43210</span>
              </div>
              <div className="flex items-center">
                <span className="text-gold-400 mr-3">✉️</span>
                <span className="text-gray-300">info@amruthdhan.com</span>
              </div>
              <div className="flex items-start">
                <span className="text-gold-400 mr-3 mt-1">📍</span>
                <span className="text-gray-300">
                  Anand Foods<br />
                  Gujarat, India
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-700 pt-12 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-2xl font-bold mb-4">Stay Updated</h4>
              <p className="text-gray-300">
                Subscribe to our newsletter for the latest updates on pure milk, 
                investment opportunities, and sustainability initiatives.
              </p>
            </div>
            <div className="flex gap-4">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 bg-gray-800 border border-gray-600 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
              <button className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-3 rounded-full font-semibold transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">
              © 2025 AmruthDhan by Anand Foods. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">Refund Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;