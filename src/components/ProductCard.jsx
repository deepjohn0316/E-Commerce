import React from 'react';
import { useNavigate } from 'react-router-dom';
import { addToCart } from '../services/cartService';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const isAuthenticated = !!localStorage.getItem('userId');

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      alert('Please login to add items to cart.');
      navigate('/login');
      return;
    }
    try {
      await addToCart(localStorage.getItem('userId'), product);
      alert('Product added to cart!');
    } catch (error) {
      console.error('Failed to add to cart:', error);
      alert('Something went wrong. Try again later.');
    }
  };

  const handleBuyNow = () => {
    if (!isAuthenticated) {
      alert('Please log in to continue.');
      navigate('/login');
      return;
    }
    navigate('/checkout', { state: { product } });
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} />
      </div>
      <h3 onClick={() => navigate(`/product/${product.id}`)}>{product.name}</h3>
      <p className="product-category">{product.category}</p>
      <p className="product-price">₹{product.price}</p>
      <div className="buttons">
        <button className="cart-button" onClick={handleAddToCart}>
          Add to Cart
        </button>
        <button className="buy-button" onClick={handleBuyNow}>
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
