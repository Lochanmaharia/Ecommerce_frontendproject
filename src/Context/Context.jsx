import React, { createContext, useState } from "react";

const StoreContext = createContext();

export default function Context({ children }) {

  // ================= STATE =================
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // ================= CART =================

  function addToCart(payload) {

    const isProductExist = cart.find((item) => item.id === payload.id);

    if (isProductExist) {
      const items = cart.map((item) =>
        item.id === payload.id
          ? { ...item, qty: item.qty + 1 }
          : item
      );
      setCart(items);
    } else {
      // ✅ FIX: qty add
      setCart([...cart, { ...payload, qty: 1 }]);
    }
  }

  function removeFromCart(id) {
    const items = cart.filter((item) => item.id !== id);
    setCart(items);
  }

  function changeQty(flag, id) {

    const items = cart.map((item) => {

      if (item.id === id) {

        if (flag === "inc") {
          return { ...item, qty: item.qty + 1 };
        }

        if (flag === "dec" && item.qty > 1) {
          return { ...item, qty: item.qty - 1 };
        }

      }

      return item;
    });

    setCart(items);
  }

  const cartTotal =
    cart.length > 0
      ? cart.reduce((sum, item) => sum + item.price * item.qty, 0)
      : 0;

  // ================= WISHLIST =================

  function addToWishlist(product) {
    const exists = wishlist.find((item) => item.id === product.id);

    if (!exists) {
      setWishlist([...wishlist, product]);
    }
  }

  function removeFromWishlist(id) {
    setWishlist(wishlist.filter((item) => item.id !== id));
  }

  function moveToCart(product) {
    addToCart(product);          // add to cart
    removeFromWishlist(product.id); // remove from wishlist
  }

  // ================= PROVIDER =================

  return (
    <StoreContext.Provider
      value={{
        // cart
        cart,
        addToCart,
        removeFromCart,
        changeQty,
        cartTotal,

        // wishlist
        wishlist,
        addToWishlist,
        removeFromWishlist,
        moveToCart,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export { StoreContext };