import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <Link to="/" className="text-2xl font-heading font-bold text-white mb-6 block">
              FreshTrade<span className="text-accent">.</span>
            </Link>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Delivering Freshness from Source to Market. We are a premier food trading company specializing in raw fish, raw chicken, and flowers globally.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white bg-opacity-10 flex items-center justify-center hover:bg-primary transition-colors">
                <FiFacebook className="text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white bg-opacity-10 flex items-center justify-center hover:bg-primary transition-colors">
                <FiTwitter className="text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white bg-opacity-10 flex items-center justify-center hover:bg-primary transition-colors">
                <FiInstagram className="text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white bg-opacity-10 flex items-center justify-center hover:bg-primary transition-colors">
                <FiLinkedin className="text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-300 hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-accent transition-colors">Services</Link></li>
              <li><Link to="/products" className="text-gray-300 hover:text-accent transition-colors">Products</Link></li>
              <li><Link to="/faq" className="text-gray-300 hover:text-accent transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-6">Our Categories</h3>
            <ul className="space-y-3">
              <li><Link to="/products?category=raw-fish" className="text-gray-300 hover:text-accent transition-colors">Premium Raw Fish</Link></li>
              <li><Link to="/products?category=raw-chicken" className="text-gray-300 hover:text-accent transition-colors">Quality Raw Chicken</Link></li>
              <li><Link to="/products?category=flowers" className="text-gray-300 hover:text-accent transition-colors">Fresh Flowers</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-accent transition-colors">Wholesale Supply</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-accent transition-colors">Cold Chain Logistics</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FiMapPin className="text-accent mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-300">123 Trade Avenue, Suite 500<br/>Business District, NY 10001</span>
              </li>
              <li className="flex items-center">
                <FiPhone className="text-accent mr-3 flex-shrink-0" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <FiMail className="text-accent mr-3 flex-shrink-0" />
                <span className="text-gray-300">info@freshtrade.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white border-opacity-20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} FreshTrade. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
