import { FiTruck, FiBox, FiGlobe, FiThermometer, FiPackage, FiBriefcase } from 'react-icons/fi';

const Services = () => {
  const services = [
    {
      icon: <FiBox className="h-8 w-8 text-white" />,
      title: 'Wholesale Supply',
      description: 'Reliable bulk supply of raw fish, chicken, and flowers tailored for restaurants, retailers, and distributors.'
    },
    {
      icon: <FiBriefcase className="h-8 w-8 text-white" />,
      title: 'Bulk Trading',
      description: 'Competitive pricing and dedicated account management for large-scale international trading.'
    },
    {
      icon: <FiGlobe className="h-8 w-8 text-white" />,
      title: 'Import and Export',
      description: 'Seamless cross-border transactions handling all customs, documentation, and compliance.'
    },
    {
      icon: <FiThermometer className="h-8 w-8 text-white" />,
      title: 'Cold Chain Logistics',
      description: 'State-of-the-art temperature-controlled transit ensuring absolute freshness from origin to destination.'
    },
    {
      icon: <FiPackage className="h-8 w-8 text-white" />,
      title: 'Packaging and Distribution',
      description: 'Customized packaging solutions that maintain product integrity and extend shelf life.'
    },
    {
      icon: <FiTruck className="h-8 w-8 text-white" />,
      title: 'Custom Orders',
      description: 'Flexible sourcing to meet unique size, grade, and volume specifications for your specific needs.'
    }
  ];

  return (
    <div className="py-12 bg-white">
      {/* Header */}
      <div className="bg-secondary text-white py-20 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">Our Services</h1>
          <p className="text-xl max-w-3xl mx-auto text-gray-300">
            Comprehensive trading solutions designed to streamline your supply chain.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-16">
           <h2 className="text-3xl font-heading font-bold text-textcolor mb-4">What We Offer</h2>
           <div className="w-16 h-1 bg-accent mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-background rounded-xl p-8 hover:-translate-y-2 transition-transform duration-300 shadow-sm hover:shadow-md border border-gray-100">
              <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mb-6 shadow-sm">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold font-heading text-textcolor mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Call to action */}
      <div className="bg-background py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-heading font-bold text-textcolor mb-6">Need a Custom Solution?</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Our logistics and trading experts are ready to build a specialized supply plan for your business.
          </p>
          <a href="/contact" className="inline-block bg-primary text-white font-medium px-8 py-3 rounded-md hover:bg-opacity-90 transition-colors">
            Contact Our Experts
          </a>
        </div>
      </div>
    </div>
  );
};

export default Services;
