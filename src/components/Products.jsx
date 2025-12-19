const Products = () => {
  const products = [
    {
      name: "Pure Buffalo Milk",
      image: "https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Rich, creamy, and 100% pure buffalo milk with exceptional nutritional value",
      features: ["High protein content", "Rich in calcium", "No preservatives", "Fresh daily delivery"],
      price: "₹80/L",
      badge: "Flagship Product"
    },
    {
      name: "Organic Paneer",
      image: "https://images.pexels.com/photos/8629675/pexels-photo-8629675.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Soft, fresh paneer made from our pure buffalo milk",
      features: ["High protein", "No chemicals", "Fresh preparation", "Ideal for cooking"],
      price: "₹300/kg",
      badge: "Fresh Daily"
    },
    {
      name: "Pure Ghee",
      image: "https://images.pexels.com/photos/5383781/pexels-photo-5383781.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Traditional clarified butter made from buffalo milk",
      features: ["Traditional method", "Rich aroma", "Long shelf life", "Pure & natural"],
      price: "₹1200/kg",
      badge: "Premium Quality"
    },
    {
      name: "Fresh Curd",
      image: "https://images.pexels.com/photos/8629670/pexels-photo-8629670.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Thick, creamy curd with natural probiotics",
      features: ["Live cultures", "Digestive benefits", "Rich texture", "Daily fresh"],
      price: "₹90/500g",
      badge: "Probiotic Rich"
    },
    {
      name: "Fresh Butter",
      image: "https://images.pexels.com/photos/8629674/pexels-photo-8629674.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Creamy, unsalted butter churned from pure buffalo milk",
      features: ["Unsalted", "Rich flavor", "Natural color", "Fresh preparation"],
      price: "₹450/500g",
      badge: "Artisanal"
    },
    {
      name: "Buttermilk",
      image: "https://images.pexels.com/photos/1310522/pexels-photo-1310522.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Refreshing traditional buttermilk with natural spices",
      features: ["Digestive aid", "Natural cooling", "Traditional spices", "Low fat"],
      price: "₹40/250ml",
      badge: "Healthy Choice"
    }
  ];

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Our <span className="text-gold-600">Products</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our range of pure, organic dairy products made with love and care from the finest buffalo milk.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-gold-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {product.badge}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-green-500 text-white font-bold px-3 py-1 rounded-full">
                    {product.price}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {product.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <span className="w-2 h-2 bg-gold-500 rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="w-full btn-primary">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;