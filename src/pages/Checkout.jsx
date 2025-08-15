import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { collection, doc, setDoc, getDoc } from 'firebase/firestore';
import './Checkout.css';  // We'll update this CSS too for Flipkart-like design

const Checkout = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    village: '',
    ward: '',
    nearestArea: '',
    post: '',
    policeStation: '',
    district: '',
    state: '',
    pincode: '',
    phonePrimary: '',
    phoneSecondary: '',
    paymentMethod: 'cod',
  });
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editAddress, setEditAddress] = useState(true);
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    const fetchCart = async () => {
      if (!userId) {
        alert('Please log in to checkout.');
        navigate('/login');
        return;
      }
      try {
        const cartRef = doc(db, 'carts', userId);
        const cartSnap = await getDoc(cartRef);
        if (cartSnap.exists()) {
          setCartItems(cartSnap.data().items || []);
        } else {
          setCartItems([]);
        }
      } catch (error) {
        console.error('Failed to fetch cart:', error);
      }
    };

    fetchCart();
  }, [userId, navigate]);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const fetchAddressByPincode = async (pincode) => {
    if (pincode.length !== 6) return;

    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
      const data = await res.json();

      if (data[0].Status === 'Success' && data[0].PostOffice.length > 0) {
        const postOffice = data[0].PostOffice[0];
        setFormData(prev => ({
          ...prev,
          village: postOffice.Block || '',
          post: postOffice.Name || '',
          district: postOffice.District || '',
          state: postOffice.State || '',
          policeStation: postOffice.Division || '', // approximation
        }));
      } else {
        alert('Invalid Pincode or no data found for this pincode.');
      }
    } catch (error) {
      console.error('Error fetching address from pincode:', error);
      alert('Failed to fetch address details. Please try again.');
    }
  };

  const handlePincodeChange = (e) => {
    const pincode = e.target.value;
    setFormData(prev => ({
      ...prev,
      pincode,
    }));

    if (pincode.length === 6) {
      fetchAddressByPincode(pincode);
    }
  };

  const getTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userId) {
      alert('You must be logged in to place an order.');
      navigate('/login');
      return;
    }

    if (cartItems.length === 0) {
      alert('Your cart is empty. Add items before checking out.');
      return;
    }

    setLoading(true);

    try {
      const orderRef = doc(collection(db, 'orders'));
      await setDoc(orderRef, {
        userId,
        orderItems: cartItems,
        orderData: formData,
        totalAmount: getTotal(),
        status: 'pending',
        timestamp: new Date(),
      });

      // Clear cart
      const cartRef = doc(db, 'carts', userId);
      await setDoc(cartRef, { items: [] });

      alert('Order placed successfully!');
      navigate('/profile');
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Error placing order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <form onSubmit={handleSubmit} className="checkout-form">
        <h2 className="checkout-title">Checkout</h2>

        {cartItems.length > 0 ? (
          <div className="order-summary">
            <h3>Order Summary</h3>
            {cartItems.map(item => (
              <div key={item.id} className="order-item">
                <span>{item.name} x {item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
            <div className="order-total">
              <strong>Total:</strong> ₹{getTotal()}
            </div>
          </div>
        ) : (
          <p>Your cart is empty.</p>
        )}

        <label className="edit-address">
          <input
            type="checkbox"
            checked={editAddress}
            onChange={() => setEditAddress(!editAddress)}
            disabled={loading}
          /> Edit Address
        </label>

        {editAddress && (
          <>
            <div className="address-fields">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={loading}
              />
              <input
                type="text"
                name="village"
                placeholder="Village"
                value={formData.village}
                onChange={handleChange}
                required
                disabled={loading}
              />
              <input
                type="text"
                name="ward"
                placeholder="Ward No"
                value={formData.ward}
                onChange={handleChange}
                required
                disabled={loading}
              />
              <input
                type="text"
                name="nearestArea"
                placeholder="Nearest Area"
                value={formData.nearestArea}
                onChange={handleChange}
                required
                disabled={loading}
              />
              <input
                type="text"
                name="post"
                placeholder="Post"
                value={formData.post}
                onChange={handleChange}
                required
                disabled={loading}
              />
              <input
                type="text"
                name="policeStation"
                placeholder="Police Station"
                value={formData.policeStation}
                onChange={handleChange}
                required
                disabled={loading}
              />
              <input
                type="text"
                name="district"
                placeholder="District"
                value={formData.district}
                onChange={handleChange}
                required
                disabled={loading}
              />
              <input
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleChange}
                required
                disabled={loading}
              />
              <input
                type="text"
                name="pincode"
                placeholder="Pincode"
                value={formData.pincode}
                onChange={handlePincodeChange}
                maxLength={6}
                required
                disabled={loading}
              />
              <input
                type="tel"
                name="phonePrimary"
                placeholder="Primary Phone Number"
                value={formData.phonePrimary}
                onChange={handleChange}
                required
                disabled={loading}
              />
              <input
                type="tel"
                name="phoneSecondary"
                placeholder="Secondary Phone Number (optional)"
                value={formData.phoneSecondary}
                onChange={handleChange}
                disabled={loading}
              />
            </div>
          </>
        )}

        <div className="payment-method">
          <label>
            <input
              type="radio"
              name="paymentMethod"
              value="cod"
              checked={formData.paymentMethod === 'cod'}
              onChange={handleChange}
              disabled={loading}
            />
            Cash on Delivery
          </label>
          <label>
            <input
              type="radio"
              name="paymentMethod"
              value="online"
              checked={formData.paymentMethod === 'online'}
              onChange={handleChange}
              disabled={loading}
            />
            Online Payment
          </label>
        </div>

        {formData.paymentMethod === 'online' && (
          <div className="online-payment-info">
            <p>Online payment integration coming soon.</p>
          </div>
        )}

        <button type="submit" className="place-order-btn" disabled={loading || cartItems.length === 0}>
          {loading ? 'Placing order...' : 'Place Order'}
        </button>
      </form>
    </div>
  );
};

export default Checkout;
