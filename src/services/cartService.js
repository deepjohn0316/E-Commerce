import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../firebase";

export const addToCart = async (userId, product) => {
  const cartRef = doc(db, 'carts', userId);
  const cartSnap = await getDoc(cartRef);

  let cartItems = [];

  if (cartSnap.exists()) {
    cartItems = cartSnap.data().items || [];
    const existingItemIndex = cartItems.findIndex(item => item.id === product.id);
    
    if (existingItemIndex > -1) {
      cartItems[existingItemIndex].quantity += 1;
    } else {
      cartItems.push({ ...product, quantity: 1 });
    }
  } else {
    cartItems = [{ ...product, quantity: 1 }];
  }

  await setDoc(cartRef, { items: cartItems }, { merge: true });
};
