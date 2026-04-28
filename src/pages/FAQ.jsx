import { useState, useEffect } from 'react';
import axios from 'axios';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

const FAQ = () => {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openIndex, setOpenIndex] = useState(0); // first open by default

  useEffect(() => {
    const fetchFaqs = async () => {
      setLoading(true);
      try {
        const projectId = import.meta.env.VITE_SANITY_PROJECT_ID;
        const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';
        
        if (!projectId) {
          // Dummy data
          setFaqs([
            { _id: '1', question: 'What is your minimum order quantity (MOQ)?', answer: 'Our minimum order quantity varies by product category. For raw fish, it is typically 1 metric ton. For poultry, it is 1 container (approx 25 metric tons). Please contact us for specific requirements.' },
            { _id: '2', question: 'Do you provide international shipping?', answer: 'Yes, we provide comprehensive international shipping services with full cold chain logistics to over 50 countries worldwide.' },
            { _id: '3', question: 'How do you ensure product freshness during delivery?', answer: 'We utilize state-of-the-art temperature-controlled containers and rapid transit routes. Our logistics partners are strictly vetted to maintain uninterrupted cold chains from origin to destination.' },
            { _id: '4', question: 'Are your products certified?', answer: 'Absolutely. All our products meet rigorous international standards and come with necessary health, origin, and quality certifications appropriate for the destination market.' },
            { _id: '5', question: 'Can I track my shipment?', answer: 'Yes, all our shipments are fully tracked. Your dedicated account manager will provide you with regular updates and a tracking portal link once the order is dispatched.' },
          ]);
          setLoading(false);
          return;
        }

        const query = encodeURIComponent('*[_type == "faq"] | order(_createdAt asc)');
        const url = `https://${projectId}.api.sanity.io/v2023-05-03/data/query/${dataset}?query=${query}`;
        
        const response = await axios.get(url);
        
        if (response.data && response.data.result) {
          setFaqs(response.data.result);
        }
      } catch (err) {
        console.error('Error fetching FAQs:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFaqs();
  }, []);

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="bg-secondary text-white py-20 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">Frequently Asked Questions</h1>
          <p className="text-xl max-w-3xl mx-auto text-gray-300">
            Find answers to common questions about our products, shipping, and trading policies.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={faq._id} 
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
              >
                <button
                  className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none focus-visible:bg-gray-50 transition-colors hover:bg-gray-50"
                  onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
                >
                  <span className="font-heading font-bold text-lg text-textcolor pr-8">{faq.question}</span>
                  {index === openIndex ? (
                    <FiChevronUp className="h-6 w-6 text-primary flex-shrink-0" />
                  ) : (
                    <FiChevronDown className="h-6 w-6 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                    index === openIndex ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-gray-600 leading-relaxed pt-2 border-t border-gray-100">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <div className="mt-16 text-center bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold font-heading text-textcolor mb-2">Still have questions?</h3>
          <p className="text-gray-600 mb-6">If you cannot find the answer to your question in our FAQ, you can always contact us.</p>
          <a href="/contact" className="inline-block bg-primary text-white px-6 py-2.5 rounded-lg font-medium hover:bg-opacity-90 transition-colors">
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
