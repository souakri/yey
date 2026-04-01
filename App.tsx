import { useState } from 'react';

const WHATSAPP_LINK = "https://wa.me/+213771620835?text=Hello%20Yahia%20Souakri%2C%20I%20am%20interested%20in%20your%20appliances.";

const products = [
  { id: 1, brand: "LG", name: "Smart Refrigerator", description: "Energy-efficient inverter technology with spacious storage.", category: "Refrigeration", brandColor: "#A50034" },
  { id: 2, brand: "Condor", name: "Split Air Conditioner", description: "Powerful cooling with eco-friendly refrigerant.", category: "Climate Control", brandColor: "#1E40AF" },
  { id: 3, brand: "ENIEM", name: "Washing Machine", description: "Made in Algeria with multiple wash programs.", category: "Laundry", brandColor: "#059669" },
  { id: 4, brand: "Beko", name: "Built-in Oven", description: "European quality with multiple cooking modes.", category: "Cooking", brandColor: "#EA580C" },
  { id: 5, brand: "LG", name: "Front Load Washer", description: "AI-powered wash cycles with steam technology.", category: "Laundry", brandColor: "#A50034" },
  { id: 6, brand: "Condor", name: "LED Smart TV 55\"", description: "4K Ultra HD display with smart features.", category: "Electronics", brandColor: "#1E40AF" },
  { id: 7, brand: "ENIEM", name: "Gas Cooker", description: "Reliable Algerian craftsmanship with safety features.", category: "Cooking", brandColor: "#059669" },
  { id: 8, brand: "Beko", name: "Dishwasher", description: "Quiet operation with multiple wash programs.", category: "Kitchen", brandColor: "#EA580C" }
];

const brands = [
  { name: "LG", color: "#A50034", tagline: "Life's Good" },
  { name: "Condor", color: "#1E40AF", tagline: "Made in Algeria" },
  { name: "ENIEM", color: "#059669", tagline: "Algerian Quality" },
  { name: "Beko", color: "#EA580C", tagline: "European Standards" }
];

function WhatsAppIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-emerald-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                <span className="text-white font-bold text-lg">YS</span>
              </div>
              <div className="hidden sm:block">
                <span className="text-white font-bold text-lg">YAHIA SOUAKRI</span>
                <span className="text-emerald-400 text-sm block -mt-1">Electroménager</span>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-300 hover:text-emerald-400 transition-colors">Home</a>
              <a href="#brands" className="text-gray-300 hover:text-emerald-400 transition-colors">Brands</a>
              <a href="#products" className="text-gray-300 hover:text-emerald-400 transition-colors">Products</a>
              <a href="#contact" className="text-gray-300 hover:text-emerald-400 transition-colors">Contact</a>
            </div>

            <div className="flex items-center space-x-4">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg transition-all duration-300 shadow-lg shadow-emerald-500/30"
              >
                <WhatsAppIcon size={20} />
                <span className="font-medium">Order Now</span>
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-white p-2"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-emerald-500/20">
              <div className="flex flex-col space-y-3">
                <a href="#home" className="text-gray-300 hover:text-emerald-400 px-2 py-1">Home</a>
                <a href="#brands" className="text-gray-300 hover:text-emerald-400 px-2 py-1">Brands</a>
                <a href="#products" className="text-gray-300 hover:text-emerald-400 px-2 py-1">Products</a>
                <a href="#contact" className="text-gray-300 hover:text-emerald-400 px-2 py-1">Contact</a>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 bg-emerald-500 text-white px-4 py-2 rounded-lg w-fit"
                >
                  <WhatsAppIcon size={20} />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section - Dark Mode 3D Effect */}
      <section id="home" className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-emerald-400/5 rounded-full blur-2xl"></div>
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'linear-gradient(rgba(16, 185, 129, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 185, 129, 0.3) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 mb-6">
                <span className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></span>
                <span className="text-emerald-400 text-sm font-medium">Premium Appliances in Batna</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Your Trusted
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">
                  Appliance Partner
                </span>
              </h1>

              <p className="text-lg text-gray-400 mb-8 max-w-xl mx-auto lg:mx-0">
                Discover top-quality home appliances from leading brands. LG, Condor, ENIEM, and Beko - all under one roof with exceptional service.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:-translate-y-1"
                >
                  <WhatsAppIcon size={24} />
                  <span>Order on WhatsApp</span>
                </a>
                <a
                  href="#products"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-white border-2 border-emerald-500/50 hover:border-emerald-400 hover:bg-emerald-500/10 transition-all duration-300"
                >
                  View Products
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-slate-700/50">
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold text-emerald-400">500+</div>
                  <div className="text-gray-400 text-sm">Happy Clients</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold text-emerald-400">4</div>
                  <div className="text-gray-400 text-sm">Top Brands</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold text-emerald-400">10+</div>
                  <div className="text-gray-400 text-sm">Years Experience</div>
                </div>
              </div>
            </div>

            {/* Right - 3D Glassmorphism Cards */}
            <div className="relative hidden lg:block">
              <div className="relative w-full h-96">
                {/* Main Card */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-80 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 shadow-2xl p-6 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="w-full h-40 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 flex items-center justify-center mb-4">
                    <span className="text-6xl">🏠</span>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-2">Smart Appliances</h3>
                  <p className="text-gray-400 text-sm">Modern technology for your home</p>
                </div>

                {/* Floating Cards */}
                <div className="absolute top-0 left-0 w-40 h-24 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 backdrop-blur-lg border border-emerald-500/30 p-4 shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
                  <div className="text-emerald-400 font-bold">LG</div>
                  <div className="text-white text-sm">Premium Quality</div>
                </div>

                <div className="absolute bottom-0 right-0 w-44 h-28 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-lg border border-blue-500/30 p-4 shadow-xl animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                  <div className="text-blue-400 font-bold">Condor</div>
                  <div className="text-white text-sm">Algerian Pride</div>
                </div>

                <div className="absolute top-10 right-10 w-36 h-20 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/10 backdrop-blur-lg border border-orange-500/30 p-3 shadow-xl animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}>
                  <div className="text-orange-400 font-bold text-sm">Beko</div>
                  <div className="text-white text-xs">European</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
          <span className="text-gray-400 text-sm mb-2">Scroll Down</span>
          <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Brands Section - Light Mode */}
      <section id="brands" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Our Partner Brands</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We bring you the best local Algerian and international brands, ensuring quality and reliability for your home.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {brands.map((brand) => (
              <div
                key={brand.name}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 group"
              >
                <div
                  className="w-20 h-20 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white font-bold text-2xl transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: brand.color }}
                >
                  {brand.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold text-slate-800 text-center mb-1">{brand.name}</h3>
                <p className="text-gray-500 text-sm text-center">{brand.tagline}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section - Light Mode */}
      <section id="products" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Our Products</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Explore our wide range of high-quality home appliances from trusted brands.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-slate-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
              >
                {/* Image Placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center overflow-hidden">
                  <div className="text-6xl opacity-50 group-hover:scale-110 transition-transform duration-300">
                    {product.category === 'Refrigeration' && '❄️'}
                    {product.category === 'Climate Control' && '🌡️'}
                    {product.category === 'Laundry' && '👕'}
                    {product.category === 'Cooking' && '🍳'}
                    {product.category === 'Electronics' && '📺'}
                    {product.category === 'Kitchen' && '🍽️'}
                  </div>
                  {/* Brand Tag */}
                  <div
                    className="absolute top-3 left-3 px-3 py-1 rounded-full text-white text-xs font-bold"
                    style={{ backgroundColor: product.brandColor }}
                  >
                    {product.brand}
                  </div>
                  {/* Category Tag */}
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/90 text-gray-700 text-xs font-medium">
                    {product.category}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-slate-800 text-lg mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-xl font-medium transition-colors duration-300"
                  >
                    <WhatsAppIcon size={18} />
                    <span>Inquire Now</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Why Choose Us?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We're committed to providing the best service and products for our customers in Batna.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '✓', title: 'Authentic Products', desc: 'Genuine appliances from authorized dealers' },
              { icon: '💰', title: 'Best Prices', desc: 'Competitive prices with flexible payment options' },
              { icon: '🚚', title: 'Fast Delivery', desc: 'Quick delivery service across Batna' },
              { icon: '🔧', title: 'After-Sales Support', desc: 'Professional installation and maintenance' }
            ].map((feature, i) => (
              <div key={i} className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-100 flex items-center justify-center text-2xl">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-slate-800 text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Get In Touch</h2>
                <p className="text-gray-400 mb-8">Have questions? We're here to help! Contact us via WhatsApp for quick responses.</p>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <span className="text-emerald-400 text-xl">📍</span>
                    </div>
                    <div>
                      <div className="text-gray-400 text-sm">Location</div>
                      <div className="text-white font-medium">Batna, Algeria</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <span className="text-emerald-400 text-xl">📞</span>
                    </div>
                    <div>
                      <div className="text-gray-400 text-sm">Phone</div>
                      <div className="text-white font-medium">+213 771 620 835</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-bold text-white mb-4">Quick Contact</h3>
                <p className="text-gray-400 mb-6">Click the button below to message us directly on WhatsApp.</p>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-3 bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-emerald-500/30"
                >
                  <WhatsAppIcon size={24} />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">YS</span>
                </div>
                <div>
                  <span className="text-white font-bold">YAHIA SOUAKRI</span>
                  <span className="text-emerald-400 text-sm block">Electroménager</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm">Your trusted partner for quality home appliances in Batna, Algeria.</p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="#home" className="text-gray-400 hover:text-emerald-400 block transition-colors">Home</a>
                <a href="#brands" className="text-gray-400 hover:text-emerald-400 block transition-colors">Brands</a>
                <a href="#products" className="text-gray-400 hover:text-emerald-400 block transition-colors">Products</a>
                <a href="#contact" className="text-gray-400 hover:text-emerald-400 block transition-colors">Contact</a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Contact Info</h4>
              <div className="space-y-2 text-gray-400 text-sm">
                <p>📍 Batna, Algeria</p>
                <p>📞 +213 771 620 835</p>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-emerald-400 hover:text-emerald-300 transition-colors">
                  <WhatsAppIcon size={16} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-gray-500 text-sm">© 2024 YAHIA SOUAKRI Electroménager. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-emerald-500 hover:bg-emerald-600 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/40 transition-all duration-300 hover:scale-110"
      >
        <WhatsAppIcon size={28} />
      </a>
    </div>
  );
}

export default App;
