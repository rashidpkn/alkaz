import { useState } from 'react';
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setStatus(null), 3000);
    }, 1500);
  };

  return (
    <div className="py-12 bg-white">
      {/* Header */}
      <div className="bg-secondary text-white py-20 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">Contact Us</h1>
          <p className="text-xl max-w-3xl mx-auto text-gray-300">
            Get in touch with our trading experts to discuss your business needs.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-heading font-bold text-textcolor mb-6">Get In Touch</h2>
            <div className="w-16 h-1 bg-accent mb-8"></div>
            <p className="text-gray-600 mb-10 text-lg">
              Whether you are looking to place a bulk order or have questions about our supply chain, our team is ready to assist you comprehensively.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center flex-shrink-0 mr-6">
                  <FiMapPin className="text-primary h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-textcolor mb-2">Our Office</h4>
                  <p className="text-gray-600">123 Trade Avenue, Suite 500<br/>Business District, NY 10001<br/>United States</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center flex-shrink-0 mr-6">
                  <FiPhone className="text-primary h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-textcolor mb-2">Phone</h4>
                  <p className="text-gray-600">+1 (555) 123-4567<br/>+1 (555) 987-6543 (Support)</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center flex-shrink-0 mr-6">
                  <FiMail className="text-primary h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-textcolor mb-2">Email</h4>
                  <p className="text-gray-600">info@freshtrade.com<br/>sales@freshtrade.com</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center flex-shrink-0 mr-6">
                  <FiClock className="text-primary h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-textcolor mb-2">Business Hours</h4>
                  <p className="text-gray-600">Monday - Friday: 8:00 AM - 6:00 PM (EST)<br/>Saturday - Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-background p-10 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold font-heading text-textcolor mb-6">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-colors outline-none"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-colors outline-none"
                  placeholder="john@example.com"
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-colors outline-none"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Your Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition-colors outline-none resize-none"
                  placeholder="Tell us about your requirements..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full bg-primary hover:bg-opacity-90 text-white font-medium py-4 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                {status === 'sending' ? (
                  <span className="animate-pulse">Sending...</span>
                ) : (
                  <>Send Message <FiSend /></>
                )}
              </button>
              
              {status === 'success' && (
                <div className="p-4 bg-green-50 text-green-700 rounded-lg text-sm border border-green-200">
                  Thank you! Your message has been sent successfully. We'll be in touch shortly.
                </div>
              )}
            </form>
          </div>
          
        </div>
      </div>

      {/* Map Section */}
      <div className="w-full h-96 bg-gray-200 relative">
        {/* Placeholder for iframe Google Maps */}
        <div className="absolute inset-0 flex items-center justify-center bg-gray-300 text-gray-500 font-medium">
          [Google Maps Embedded Here]
        </div>
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.1583091352!2d-74.11976373946234!3d40.69766374859258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 z-10 opacity-50 hover:opacity-100 transition-opacity duration-500"
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
