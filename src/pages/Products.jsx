import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { urlFor } from '../sanity/client'; // still using builder for images

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  const categories = ['All', 'Raw Fish', 'Raw Chicken', 'Flowers'];

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const projectId = import.meta.env.VITE_SANITY_PROJECT_ID;
        const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';
        
        // Fallback dummy data if no project ID is configured
        if (!projectId) {
          console.warn('No Sanity Project ID found. Using dummy data.');
          setProducts([
            { _id: '1', name: 'Atlantic Salmon', category: 'Raw Fish', description: 'Premium whole Atlantic Salmon.', image: null, isFeatured: true, price: 'Contact for price' },
            { _id: '2', name: 'Yellowfin Tuna', category: 'Raw Fish', description: 'Sashimi-grade Yellowfin Tuna flanks.', image: null, isFeatured: false, price: 'Contact for price' },
            { _id: '3', name: 'Whole Chicken', category: 'Raw Chicken', description: 'Grade A whole raw chicken.', image: null, isFeatured: true, price: 'Contact for price' },
            { _id: '4', name: 'Chicken Breast', category: 'Raw Chicken', description: 'Boneless, skinless chicken breasts.', image: null, isFeatured: false, price: 'Contact for price' },
            { _id: '5', name: 'Dutch Tulips', category: 'Flowers', description: 'Freshly cut premium Dutch tulips.', image: null, isFeatured: true, price: 'Contact for price' },
            { _id: '6', name: 'Ecuadorian Roses', category: 'Flowers', description: 'Long-stem red roses from Ecuador.', image: null, isFeatured: false, price: 'Contact for price' },
          ]);
          setLoading(false);
          return;
        }

        const query = encodeURIComponent('*[_type == "product"]{_id, name, slug, category->{title}, image, description, isFeatured, price}');
        const url = `https://${projectId}.api.sanity.io/v2023-05-03/data/query/${dataset}?query=${query}`;
        
        const response = await axios.get(url);
        
        if (response.data && response.data.result) {
          const formattedProducts = response.data.result.map(p => ({
            ...p,
            category: p.category?.title || 'Uncategorized'
          }));
          setProducts(formattedProducts);
        }
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(product => product.category.toLowerCase() === activeCategory.toLowerCase());

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat.toLowerCase().replace(' ', '-') });
    }
  };

  // Convert raw search param back to proper category string if needed
  useEffect(() => {
    const catParam = searchParams.get('category');
    if (catParam) {
      const formatted = catParam.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
      if (categories.includes(formatted)) {
         setActiveCategory(formatted);
      } else {
         setActiveCategory('All');
      }
    } else {
      setActiveCategory('All');
    }
  }, [searchParams]);

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 py-10">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-textcolor mb-6">Our Products</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Browse our extensive catalog of high-quality, sustainably sourced products.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                activeCategory === cat 
                  ? 'bg-primary text-white shadow-md' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : error ? (
          <div className="text-center text-red-500 py-10 bg-white rounded-lg shadow-sm border border-red-100">
            <p>{error}</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center text-gray-500 py-20 bg-white rounded-lg shadow-sm">
            <p className="text-xl">No products found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div key={product._id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100 group">
                <div className="h-64 bg-gray-200 relative overflow-hidden">
                  {product.image ? (
                    <img 
                      src={urlFor(product.image).width(600).height(400).url()} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                      No Image Available
                    </div>
                  )}
                  {product.isFeatured && (
                    <div className="absolute top-4 right-4 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                      Featured
                    </div>
                  )}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-primary text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    {product.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold font-heading text-textcolor mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2 text-sm">{product.description}</p>
                  
                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                     <span className="font-semibold text-primary">
                       {product.price || 'Contact for price'}
                     </span>
                     <button className="text-secondary hover:text-primary font-medium text-sm transition-colors">
                       Inquire Now
                     </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
