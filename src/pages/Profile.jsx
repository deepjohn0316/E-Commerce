import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { onAuthChange, logout } from '../services/authService';
import { db } from '../firebase';
import { doc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';
import './Profile.css';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthChange(async (firebaseUser) => {
      if (firebaseUser) {
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        const userSnap = await getDoc(userDocRef);

        if (userSnap.exists()) {
          setUser({ uid: firebaseUser.uid, ...userSnap.data() });
        } else {
          setUser({ uid: firebaseUser.uid, email: firebaseUser.email });
        }

        // Fetch user orders
        const orderQuery = query(collection(db, 'orders'), where('userId', '==', firebaseUser.uid));
        const orderSnap = await getDocs(orderQuery);
        const userOrders = orderSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setOrders(userOrders);
      } else {
        setUser(null);
        navigate('/login');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await logout();
    localStorage.clear();
    alert('You have been logged out.');
    navigate('/login');
  };

  if (loading) return <div className="profile-page">Loading profile...</div>;
  if (!user) return null;

  const profileImageUrl = `https://api.dicebear.com/6.x/initials/svg?seed=${user.email || 'User'}`;

  return (
    <div className="profile-page">
      <div className="profile-header">
        <img src={profileImageUrl} alt="Profile" className="profile-pic" />
        <h2>Hello, {user.firstName || 'User'} 👋</h2>
        <button className="logout-button" onClick={handleLogout}>Logout</button>
      </div>

      <div className="profile-details">
        <h3>Account Information</h3>
        <p><strong>Full Name:</strong> {user.firstName || ''} {user.lastName || ''}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone || 'Not Provided'}</p>
        <p><strong>Address:</strong> {user.address || 'Not Provided'}</p>
      </div>

      <div className="orders-section">
        <h3>Your Orders</h3>
        {orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          <ul className="order-list">
            {orders.map(order => (
              <li key={order.id} className="order-item">
                <p><strong>Order ID:</strong> {order.id}</p>
                <p><strong>Items:</strong> {order.items?.length || 0}</p>
                <p><strong>Total:</strong> ₹{order.total || 'N/A'}</p>
                <p><strong>Status:</strong> {order.status || 'Pending'}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Profile;
