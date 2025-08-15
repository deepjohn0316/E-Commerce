import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';
import './Home.css';
import { getAllProducts } from '../services/productService';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [filteredCategory, setFilteredCategory] = useState('All');
  const [adsIndex, setAdsIndex] = useState(0);

  const categories = ['All', 'Electronics', 'Clothing', 'Grocery', 'Books'];

  const ads = [
    { image: '/ads/ad1.jpg', alt: 'Summer Sale' },
    { image: '/ads/ad2.jpg', alt: 'Electronics Discount' },
    { image: '/ads/ad3.jpg', alt: 'New Arrivals' },
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      const allProducts = await getAllProducts();
      setProducts(allProducts);
    };

    fetchProducts();

    const interval = setInterval(() => {
      setAdsIndex((prev) => (prev + 1) % ads.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const filteredProducts =
    filteredCategory === 'All'
      ? products
      : products.filter((p) => p.category === filteredCategory);

  const offerProducts = products.filter((p) => p.offer === true);

  return (
    <div className="home-container">
      <section className="ads-banner">
        <img src={ads[adsIndex].image} alt={ads[adsIndex].alt} />
      </section>

      <section className="hero-section">
        <h1>Welcome to Your Local Shop</h1>
        <p>Find the best products at unbeatable prices.</p>
      </section>

      <section className="category-filter">
        <CategoryFilter
          categories={categories}
          selectedCategory={filteredCategory}
          onSelectCategory={setFilteredCategory}
        />
      </section>

      {offerProducts.length > 0 && (
        <section className="products-section">
          <h2>🔥 Limited Time Offers</h2>
          <div className="product-grid">
            {offerProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      <section className="products-section">
        <h2>{filteredCategory} Products</h2>
        {filteredProducts.length === 0 ? (
          <p className="no-products">No products found in this category.</p>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
