const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8">
              Our <span className="text-gold-600">Story</span>
            </h2>
            
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                <strong className="text-gold-600">AmruthDhan</strong> is the flagship milk division of Anand Foods, 
                created with the vision of restoring purity in a world where adulteration has become increasingly common.
              </p>
              
              <p>
                Today, finding genuine buffalo milk — free from chemicals, mixing, preservatives, or dilution — is rare. 
                AmruthDhan fills this gap with a promise built on <strong>freshness, transparency, and authenticity</strong>.
              </p>
              
              <p>
                Our mission extends beyond just providing pure milk. We're building Asia's largest sustainable dairy ecosystem, 
                with ethical farming practices, solar-powered farms, and gobar gas systems that benefit both animals and environment.
              </p>
              
              <p className="text-green-600 font-semibold">
                Milk is not just another product — it is part of every family's daily life. 
                AmruthDhan ensures that what reaches your home is pure, safe, and exactly as nature intended.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-gold-50 rounded-xl">
                <div className="text-2xl font-bold text-gold-600 mb-2">100%</div>
                <div className="text-sm text-gray-600">Pure Buffalo Milk</div>
              </div>
              <div className="text-center p-6 bg-green-50 rounded-xl">
                <div className="text-2xl font-bold text-green-600 mb-2">0</div>
                <div className="text-sm text-gray-600">Chemicals Added</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="animate-fade-in">
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1300550/pexels-photo-1300550.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Buffalo farm" 
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gold-600">15+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;