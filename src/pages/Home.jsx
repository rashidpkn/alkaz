import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-background overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-transparent z-10 opacity-70"></div>
          {/* using a placeholder structure, but can be replaced with real images */}
          <div className="w-full h-full bg-secondary"></div> 
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full py-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary bg-opacity-20 text-accent font-medium text-sm mb-6 border border-primary border-opacity-30">
              Premium Quality Sourcing
            </span>
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-white leading-tight mb-6">
              Delivering Freshness from <span className="text-accent">Source to Market.</span>
            </h1>
            <p className="text-xl text-gray-200 mb-10 leading-relaxed max-w-2xl">
              FreshTrade is a global leader in supplying premium raw fish, top-quality raw chicken, and exquisite fresh flowers to businesses worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/products" className="bg-primary hover:bg-opacity-90 text-white px-8 py-4 rounded-md font-medium text-lg transition-colors duration-200 flex items-center justify-center">
                View Products <FiArrowRight className="ml-2" />
              </Link>
              <Link to="/contact" className="bg-white hover:bg-gray-100 text-textcolor px-8 py-4 rounded-md font-medium text-lg transition-colors duration-200 flex items-center justify-center">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-textcolor mb-4">Explore Our Categories</h2>
            <div className="w-24 h-1 bg-accent mx-auto"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">We specialize in sourcing and delivering only the highest quality products tailored to your business needs.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Category 1 */}
            <div className="group relative rounded-xl overflow-hidden shadow-lg h-96 flex items-end">
              <div className="absolute inset-0 bg-primary opacity-20 group-hover:opacity-10 transition-opacity"></div>
              {/* placeholder color */}
              <div className="absolute inset-0 bg-secondary z-[-1]"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-0"></div>
              <div className="relative z-10 p-8 w-full transform transition-transform duration-300 group-hover:-translate-y-4">
                <h3 className="text-2xl font-bold text-white mb-2">Premium Raw Fish</h3>
                <p className="text-gray-200 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">Sustainably caught, processed, and shipped to maintain optimal freshness.</p>
                <Link to="/products?category=raw-fish" className="text-accent flex items-center font-medium">
                  Browse Selection <FiArrowRight className="ml-1" />
                </Link>
              </div>
            </div>

            {/* Category 2 */}
            <div className="group relative rounded-xl overflow-hidden shadow-lg h-96 flex items-end">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-0"></div>
              <div className="absolute inset-0 bg-orange-800 z-[-1]"></div>
              <div className="relative z-10 p-8 w-full transform transition-transform duration-300 group-hover:-translate-y-4">
                <h3 className="text-2xl font-bold text-white mb-2">Quality Raw Chicken</h3>
                <p className="text-gray-200 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">Hygienically processed raw chicken ready for bulk international delivery.</p>
                <Link to="/products?category=raw-chicken" className="text-accent flex items-center font-medium">
                  Browse Selection <FiArrowRight className="ml-1" />
                </Link>
              </div>
            </div>

            {/* Category 3 */}
            <div className="group relative rounded-xl overflow-hidden shadow-lg h-96 flex items-end">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-0"></div>
              <div className="absolute inset-0 bg-pink-800 z-[-1]"></div>
              <div className="relative z-10 p-8 w-full transform transition-transform duration-300 group-hover:-translate-y-4">
                <h3 className="text-2xl font-bold text-white mb-2">Fresh Flowers</h3>
                <p className="text-gray-200 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">Vibrant, long-lasting blooms sourced from the world's best farms.</p>
                <Link to="/products?category=flowers" className="text-accent flex items-center font-medium">
                  Browse Selection <FiArrowRight className="ml-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-textcolor mb-6">Why Partner With FreshTrade?</h2>
              <div className="w-24 h-1 bg-accent mb-8"></div>
              <p className="text-gray-600 mb-8 text-lg">
                With decades of collective experience in global food trading, we understand the critical nature of the supply chain. We don't just supply products; we provide peace of mind.
              </p>
              
              <ul className="space-y-6">
                {[
                  'Uncompromising Quality Assurance Standards',
                  'Efficient Global Cold Chain Logistics',
                  'Dedicated Account Management & Support',
                  'Sustainable & Ethical Sourcing Practices'
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <FiCheckCircle className="text-primary h-6 w-6 mr-4 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-800 font-medium text-lg">{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-10">
                <Link to="/about" className="inline-block border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-md font-medium transition-colors">
                  Learn More About Us
                </Link>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                   <div className="bg-white p-8 rounded-xl shadow-sm text-center">
                     <h4 className="text-4xl font-bold text-primary mb-2">15+</h4>
                     <p className="text-gray-500">Years Experience</p>
                   </div>
                   <div className="bg-secondary p-8 rounded-xl shadow-sm text-center text-white">
                     <h4 className="text-4xl font-bold mb-2">50+</h4>
                     <p className="text-gray-300">Countries Served</p>
                   </div>
                </div>
                <div className="space-y-4 mt-8">
                   <div className="bg-accent p-8 rounded-xl shadow-sm text-center text-white">
                     <h4 className="text-4xl font-bold mb-2">99%</h4>
                     <p className="text-white/80">On-Time Delivery</p>
                   </div>
                   <div className="bg-white p-8 rounded-xl shadow-sm text-center">
                     <h4 className="text-4xl font-bold text-primary mb-2">24/7</h4>
                     <p className="text-gray-500">Global Support</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Ready to scale your supply?</h2>
          <p className="text-xl text-primary-100 mb-10 max-w-3xl mx-auto opacity-90">
            Contact our dedicated trade specialists today for a custom quote on bulk raw fish, chicken, or flowers.
          </p>
          <Link to="/contact" className="bg-accent hover:bg-opacity-90 text-white px-10 py-4 rounded-md font-bold text-lg inline-block transition-transform transform hover:-translate-y-1 shadow-lg">
            Request A Quote
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
