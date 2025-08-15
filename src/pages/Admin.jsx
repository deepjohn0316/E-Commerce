import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { requestNotificationPermission } from '../services/messagingService';
import './Admin.css';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', category: '', description: '', imageUrl: '', offer: '', discount: '' });
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const productsCollection = await getDocs(collection(db, 'products'));
      setProducts(productsCollection.docs.map(doc => ({ ...doc.data(), id: doc.id })));

      const ordersCollection = await getDocs(collection(db, 'orders'));
      setOrders(ordersCollection.docs.map(doc => ({ ...doc.data(), id: doc.id })));

      const usersCollection = await getDocs(collection(db, 'users'));
      setUsers(usersCollection.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    };
    fetchData();
    requestNotificationPermission();
  }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const docRef = await addDoc(collection(db, 'products'), newProduct);
    setProducts([...products, { ...newProduct, id: docRef.id }]);
    setNewProduct({ name: '', price: '', category: '', description: '', imageUrl: '', offer: '', discount: '' });
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    const productDoc = doc(db, 'products', editingProduct.id);
    await updateDoc(productDoc, editingProduct);
    setProducts(products.map(p => p.id === editingProduct.id ? editingProduct : p));
    setEditingProduct(null);
  };

  const handleUpdateOrderStatus = async (id, status) => {
    const orderDoc = doc(db, 'orders', id);
    await updateDoc(orderDoc, { status });
  };

  const handleUpdateOrder = async (id, data) => {
    const orderDoc = doc(db, 'orders', id);
    await updateDoc(orderDoc, data);
  };

  const handleDeleteProduct = async (id) => {
    const productDoc = doc(db, 'products', id);
    await deleteDoc(productDoc);
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div className="admin-container">
      <div className="admin-sidebar">
        <h2>Admin Panel</h2>
        <button onClick={() => setActiveTab('dashboard')} className={activeTab === 'dashboard' ? 'active' : ''}>Dashboard</button>
        <button onClick={() => setActiveTab('products')} className={activeTab === 'products' ? 'active' : ''}>Products</button>
        <button onClick={() => setActiveTab('orders')} className={activeTab === 'orders' ? 'active' : ''}>Orders</button>
        <button onClick={() => setActiveTab('users')} className={activeTab === 'users' ? 'active' : ''}>Users</button>
      </div>
      <div className="admin-content">
        {activeTab === 'products' && (
          <div>
            <h2>Product Management</h2>
            <form onSubmit={handleAddProduct}>
              <input type="text" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} placeholder="Product Name" required />
              <input type="number" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} placeholder="Price" required />
              <input type="text" value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} placeholder="Category" required />
              <input type="text" value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} placeholder="Description" required />
              <input type="text" value={newProduct.imageUrl} onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })} placeholder="Image URL" required />
              <input type="text" value={newProduct.offer} onChange={(e) => setNewProduct({ ...newProduct, offer: e.target.value })} placeholder="Offer" />
              <input type="number" value={newProduct.discount} onChange={(e) => setNewProduct({ ...newProduct, discount: e.target.value })} placeholder="Discount %" />
              <button type="submit">Add Product</button>
            </form>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>${product.price}</td>
                    <td>{product.category}</td>
                    <td>
                      <button onClick={() => setEditingProduct(product)}>Edit</button>
                      <button onClick={() => handleDeleteProduct(product.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {editingProduct && (
              <div className="modal">
                <form onSubmit={handleUpdateProduct}>
                  <h2>Edit Product</h2>
                  <input type="text" value={editingProduct.name} onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })} />
                  <input type="number" value={editingProduct.price} onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })} />
                  <input type="text" value={editingProduct.category} onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })} />
                  <input type="text" value={editingProduct.description} onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })} />
                  <input type="text" value={editingProduct.imageUrl} onChange={(e) => setEditingProduct({ ...editingProduct, imageUrl: e.target.value })} />
                  <input type="text" value={editingProduct.offer} onChange={(e) => setEditingProduct({ ...editingProduct, offer: e.target.value })} />
                  <input type="number" value={editingProduct.discount} onChange={(e) => setEditingProduct({ ...editingProduct, discount: e.target.value })} />
                  <button type="submit">Update Product</button>
                  <button onClick={() => setEditingProduct(null)}>Cancel</button>
                </form>
              </div>
            )}
          </div>
        )}
        {activeTab === 'orders' && (
          <div>
            <h2>Order Management</h2>
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Shipping Date</th>
                  <th>Live Location</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>${order.total}</td>
                    <td>{order.status}</td>
                    <td><input type="date" onChange={(e) => handleUpdateOrder(order.id, { shippingDate: e.target.value })} /></td>
                    <td><input type="text" placeholder="Enter live location URL" onChange={(e) => handleUpdateOrder(order.id, { liveLocation: e.target.value })} /></td>
                    <td>
                      <select onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {activeTab === 'users' && (
          <div>
            <h2>User Management</h2>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>{user.firstName} {user.lastName}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
