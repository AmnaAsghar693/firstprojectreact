import { Link } from "react-router-dom";

function Footer() {
  const handleSubscribe = () => {
    alert("✅ Thank you for subscribing! We'll keep you updated.");
  };

  return (
    <footer className="bg-white border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand Section */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-3 tracking-tight">
              ShopSphere
            </h2>
            <p className="text-gray-600 leading-relaxed max-w-xs">
              Premium products for a better lifestyle. Quality meets elegance.
            </p>
            
            {/* Social Icons with Animation */}
            <div className="flex gap-5 mt-8">
              <a href="#" className="text-3xl hover:scale-125 hover:text-blue-600 transition-all duration-300">📘</a>
              <a href="#" className="text-3xl hover:scale-125 hover:text-blue-600 transition-all duration-300">🐦</a>
              <a href="#" className="text-3xl hover:scale-125 hover:text-blue-600 transition-all duration-300">📸</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-600 hover:text-gray-900 hover:translate-x-2 transition-all duration-300">Home</Link></li>
              <li><Link to="/about" className="text-gray-600 hover:text-gray-900 hover:translate-x-2 transition-all duration-300">About Us</Link></li>
              <li><Link to="/services" className="text-gray-600 hover:text-gray-900 hover:translate-x-2 transition-all duration-300">Services</Link></li>
              <li><Link to="/contact" className="text-gray-600 hover:text-gray-900 hover:translate-x-2 transition-all duration-300">Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Categories</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-gray-900 hover:translate-x-2 transition-all duration-300">Electronics</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 hover:translate-x-2 transition-all duration-300">Fashion</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 hover:translate-x-2 transition-all duration-300">Accessories</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900 hover:translate-x-2 transition-all duration-300">Furniture</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Newsletter</h3>
            <p className="text-gray-600 mb-5">Stay updated with our latest deals and offers</p>
            
            <div className="flex">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-gray-50 border border-gray-300 focus:border-gray-400 rounded-l-2xl px-5 py-3.5 w-full focus:outline-none transition-all"
              />
              <button 
                onClick={handleSubscribe}
                className="bg-gray-900 hover:bg-black text-white px-8 rounded-r-2xl font-medium transition-all duration-300 hover:shadow-lg"
              >
                Subscribe
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-3">We respect your inbox. No spam ever.</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 mt-16 pt-8 text-center text-gray-500 text-sm">
          © 2026 ShopSphere • All Rights Reserved | Made with ❤️ for you
        </div>
      </div>
    </footer>
  );
}

export default Footer;