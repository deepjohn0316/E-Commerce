import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById, deleteProductById } from '../services/productService';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const isAdmin = localStorage.getItem('role') === 'admin'; // You must set this during login

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (error) {
        console.error('Error loading product:', error);
        alert('Product not found.');
        navigate('/');
      }
    };
    fetchProduct();
  }, [id, navigate]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const userId = localStorage.getItem('userId');
    if (!userId) {
      alert('User not logged in properly.');
      navigate('/login');
      return;
    }

    try {
      const cartRef = doc(db, 'carts', userId);
      const cartSnap = await getDoc(cartRef);

      const cartItems = cartSnap.exists()
        ? [...(cartSnap.data().items || []), { ...product, quantity: 1 }]
        : [{ ...product, quantity: 1 }];

      await setDoc(cartRef, { items: cartItems }, { merge: true });

      alert('Product added to cart!');
      navigate('/cart');
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Error adding product to cart.');
    }
  };

  const handleBuyNow = () => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      navigate('/shipping');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await deleteProductById(id);
      alert('Product deleted!');
      navigate('/');
    } catch (error) {
      console.error('Delete error:', error);
      alert('Could not delete product.');
    }
  };

  if (!product) return <div>Loading...</div>;

  return (
    <div className="product-detail">
      <img src={product.image} alt={product.name} />
      <div className="product-info">
        <h2>{product.name}</h2>
        <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Price:</strong> ₹{product.price}</p>
        <p>{product.description}</p>
        <button onClick={handleAddToCart}>Add to Cart</button>
        <button onClick={handleBuyNow} className="buy-now-btn">Buy Now</button>

        {isAdmin && (
          <div className="admin-actions">
            <button onClick={() => navigate(`/edit-product/${id}`)}>Edit Product</button>
            <button onClick={handleDelete} className="delete-btn">Delete Product</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
