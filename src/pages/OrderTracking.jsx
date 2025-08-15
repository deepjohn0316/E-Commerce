import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { collection, query, where, getDocs, orderBy, limit } from 'firebase/firestore';
import './OrderTracking.css';

const OrderTracking = () => {
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    const fetchMostRecentOrder = async () => {
      if (!userId) {
        alert('You must be logged in to track an order.');
        navigate('/login');
        return;
      }

      const ordersRef = collection(db, 'orders');
      const q = query(
        ordersRef,
        where('userId', '==', userId),
        orderBy('createdAt', 'desc'),
        limit(1)
      );

      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        const mostRecentOrder = querySnapshot.docs[0].data();
        mostRecentOrder.id = querySnapshot.docs[0].id;
        setOrder(mostRecentOrder);
      }
    };

    fetchMostRecentOrder();
  }, [userId, navigate]);

  if (!order) {
    return <div>Loading order details...</div>;
  }

  // Mock tracking history for now
  const trackingHistory = [
    { status: 'Order Placed', date: order.createdAt.toDate().toLocaleDateString(), location: 'Warehouse' },
    { status: 'Packed', date: new Date().toLocaleDateString(), location: 'Warehouse' },
  ];

  return (
    <div className="order-tracking-container">
      <h1>Order Tracking</h1>
      <div className="order-details">
        <p><strong>Order ID:</strong> {order.id}</p>
        <p><strong>Status:</strong> {order.status}</p>
        <p><strong>Estimated Delivery:</strong> Calculating...</p>
      </div>
      <div className="tracking-history">
        <h2>Tracking History</h2>
        <ul>
          {trackingHistory.map((item, index) => (
            <li key={index} className="tracking-item">
              <div className="tracking-status">{item.status}</div>
              <div className="tracking-date">{item.date}</div>
              <div className="tracking-location">{item.location}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default OrderTracking;
