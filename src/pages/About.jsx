import { Link } from 'react-router-dom';
import { FiCheck, FiTarget, FiEye } from 'react-icons/fi';

const About = () => {
  return (
    <div className="py-12 bg-white">
      {/* Header */}
      <div className="bg-secondary text-white py-20 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">About FreshTrade</h1>
          <p className="text-xl max-w-3xl mx-auto text-gray-300">
            A trusted partner in global food trading, committed to uncompromising quality and seamless logistics.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Company Overview */}
        <div className="mb-24 flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <div className="w-full h-[400px] bg-gray-200 rounded-xl overflow-hidden relative shadow-lg">
              <div className="absolute inset-0 bg-primary opacity-10"></div>
              {/* Image Placeholder */}
              <div className="flex items-center justify-center h-full w-full bg-gradient-to-br from-gray-100 to-gray-300">
                <span className="text-gray-400 font-medium">Company Image</span>
              </div>
            </div>
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-heading font-bold text-textcolor mb-6">Our Story</h2>
            <div className="w-16 h-1 bg-accent mb-6"></div>
            <p className="text-gray-600 mb-4 text-lg leading-relaxed">
              Founded over a decade ago, FreshTrade emerged with a singular purpose: to bridge the gap between premium global producers and discerning international markets. 
            </p>
            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              Today, we are a leading trading house specializing in raw fish, poultry, and vibrant floriculture. Our robust network spans across continents, ensuring that freshness is preserved at every step of the journey.
            </p>
            <div className="bg-background p-6 rounded-lg border border-gray-100 border-l-4 border-l-primary">
              <p className="text-gray-700 italic">"Our commitment is simple — deliver superior quality with absolute reliability."</p>
            </div>
          </div>
        </div>

        {/* Mission and Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <div className="bg-background p-10 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center mb-6">
              <FiTarget size={28} />
            </div>
            <h3 className="text-2xl font-bold font-heading mb-4 text-textcolor">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To provide our clients with the finest quality food and floral products globally through sustainable sourcing, state-of-the-art cold chain logistics, and unparalleled customer service.
            </p>
          </div>
          <div className="bg-background p-10 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-secondary text-white rounded-full flex items-center justify-center mb-6">
              <FiEye size={28} />
            </div>
            <h3 className="text-2xl font-bold font-heading mb-4 text-textcolor">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To be the most trusted and preferred global trading partner, leading the industry in standardizing quality, transparency, and sustainability in the food and floral supply chain.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-textcolor mb-4">Our Core Values</h2>
            <div className="w-16 h-1 bg-accent mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Quality First', desc: 'We never compromise on the quality of our goods.' },
              { title: 'Integrity', desc: 'Transparency and honesty in all our dealings.' },
              { title: 'Sustainability', desc: 'Sourcing responsibly to protect our planet.' },
              { title: 'Reliability', desc: 'Delivering on time, every single time.' }
            ].map((value, idx) => (
              <div key={idx} className="border border-gray-100 p-8 rounded-xl hover:border-primary transition-colors text-center">
                <h4 className="text-xl font-bold text-textcolor mb-3">{value.title}</h4>
                <p className="text-gray-500">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
