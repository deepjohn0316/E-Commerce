import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { doc, getDoc, setDoc, collection, addDoc } from 'firebase/firestore';
import './OrderSummary.css';

const OrderSummary = () => {
  const [cartItems, setCartItems] = useState([]);
  const [shippingAddress, setShippingAddress] = useState(null);
  const navigate = useNavigate();
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    const fetchCartItems = async () => {
      if (!userId) {
        alert('You must be logged in to view the summary.');
        navigate('/login');
        return;
      }
      const cartRef = doc(db, 'carts', userId);
      const cartSnap = await getDoc(cartRef);
      if (cartSnap.exists()) {
        setCartItems(cartSnap.data().items);
      }
    };

    const fetchShippingAddress = () => {
      const savedAddress = localStorage.getItem('shippingAddress');
      if (savedAddress) {
        setShippingAddress(JSON.parse(savedAddress));
      } else {
        alert('Shipping address not found.');
        navigate('/shipping');
      }
    };

    fetchCartItems();
    fetchShippingAddress();
  }, [userId, navigate]);

  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const placeOrderHandler = async () => {
    if (!userId || !shippingAddress || cartItems.length === 0) {
      alert('Cannot place order. Missing user, shipping, or cart information.');
      return;
    }

    const order = {
      userId,
      items: cartItems,
      shippingAddress,
      paymentMethod: 'Cash on Delivery',
      status: 'Order Placed',
      createdAt: new Date(),
    };

    try {
      const docRef = await addDoc(collection(db, 'orders'), order);
      console.log('Order placed with ID: ', docRef.id);

      // Clear the cart
      const cartRef = doc(db, 'carts', userId);
      await setDoc(cartRef, { items: [] });

      alert('Order placed successfully!');
      navigate('/order-tracking');
    } catch (error) {
      console.error('Error placing order:', error.message);
      alert(`Failed to place order. Error: ${error.message}`);
    }
  };

  if (!shippingAddress || cartItems.length === 0) {
    return <div>Loading...</div>;
  }

  return (
    <div className="order-summary-container">
      <h1>Order Summary</h1>
      <div className="summary-section">
        <h2>Shipping Address</h2>
        <p>{shippingAddress.address}</p>
        <p>{shippingAddress.city}, {shippingAddress.postalCode}</p>
        <p>{shippingAddress.country}</p>
      </div>
      <div className="summary-section">
        <h2>Payment Method</h2>
        <p>Cash on Delivery</p>
      </div>
      <div className="summary-section">
        <h2>Order Items</h2>
        {cartItems.map((item) => (
          <div key={item.id} className="order-item">
            <span>{item.name} (x{item.quantity})</span>
            <span>₹{item.price * item.quantity}</span>
          </div>
        ))}
      </div>
      <div className="summary-total">
        <strong>Total:</strong>
        <strong>₹{total}</strong>
      </div>
      <button onClick={placeOrderHandler} className="btn-place-order">
        Place Order
      </button>
    </div>
  );
};

export default OrderSummary;
