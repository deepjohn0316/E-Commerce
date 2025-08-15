import { db } from '../firebase';
import { collection, getDocs, getDoc, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';

// Return all products
export const getAllProducts = async () => {
  const productsCollection = await getDocs(collection(db, 'products'));
  return productsCollection.docs.map(doc => ({ ...doc.data(), id: doc.id }));
};

// Return product by ID
export const getProductById = async (id) => {
  const productDoc = await getDoc(doc(db, 'products', id));
  if (!productDoc.exists()) throw new Error('Product not found');
  return { ...productDoc.data(), id: productDoc.id };
};

// Delete product by ID
export const deleteProductById = async (id) => {
  const productDoc = doc(db, 'products', id);
  await deleteDoc(productDoc);
};

// Add a new product
export const addProduct = async (product) => {
  const docRef = await addDoc(collection(db, 'products'), product);
  return { ...product, id: docRef.id };
};

// Update an existing product
export const updateProduct = async (id, updatedData) => {
  const productDoc = doc(db, 'products', id);
  await updateDoc(productDoc, updatedData);
  return { id, ...updatedData };
};

// Seed products (optional, for initial setup)
export const seedProducts = async () => {
  const products = [
    { name: 'Smartphone', price: 14999, category: 'Electronics', image: '/images/IMG_20240224_210555.jpg' },
    { name: 'Laptop Dell', price: 59999, category: 'Electronics', image: '/images/laptop.jpeg' },
    { name: 'T-Shirt', price: 499, category: 'Clothing', image: '/images/t-shirt.jpg' },
    { name: 'Jeans', price: 1299, category: 'Clothing', image: '/images/jeans.jpg' },
    { name: 'Rice - 5kg', price: 299, category: 'Grocery', image: '/images/rice.jpg' },
    { name: 'Cooking Oil - 1L', price: 120, category: 'Grocery', image: '/images/oil.jpg' },
    { name: 'The Alchemist', price: 350, category: 'Books', image: '/images/alchemist.jpg' },
    { name: 'Atomic Habits', price: 480, category: 'Books', image: '/images/atomic-habits.jpg' }
  ];

  for (const product of products) {
    await addDoc(collection(db, 'products'), product);
  }
};
