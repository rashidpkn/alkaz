import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import productsData from '../data/products.json';
import categoriesData from '../data/category/categories.json';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  // Extract category names for the filter buttons, including 'All'
  const categories = ['All', ...categoriesData.map(c => c.name)];

  useEffect(() => {
    // Load data from the imported JSON
    setProducts(productsData);
    setLoading(false);
  }, []);

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(product => product.category.toLowerCase() === activeCategory.toLowerCase());

  const handleCategoryChange = (catName) => {
    setActiveCategory(catName);
    if (catName === 'All') {
      setSearchParams({});
    } else {
      const category = categoriesData.find(c => c.name === catName);
      if (category) {
        setSearchParams({ category: category.slug });
      }
    }
  };

  useEffect(() => {
    const catParam = searchParams.get('category');
    if (catParam) {
      // Find matching category from our data using slug
      const matchedCategory = categoriesData.find(c => c.slug === catParam);
      if (matchedCategory) {
        setActiveCategory(matchedCategory.name);
      } else if (catParam.toLowerCase() === 'all') {
        setActiveCategory('All');
      } else {
        setActiveCategory('All');
      }
    } else {
      setActiveCategory('All');
    }
  }, [searchParams, categoriesData]);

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
                activeCategory.toLowerCase() === cat.toLowerCase()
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
        ) : filteredProducts.length === 0 ? (
          <div className="text-center text-gray-500 py-20 bg-white rounded-lg shadow-sm">
            <p className="text-xl">No products found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100 group">
                <div className="h-64 bg-gray-200 relative overflow-hidden">
                  {product.image ? (
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                      <span className="text-sm font-medium">{product.name} Image</span>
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
