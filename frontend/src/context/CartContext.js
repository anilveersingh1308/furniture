import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const CartContext = createContext();

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

// Generate or get session ID
const getSessionId = () => {
  let sessionId = localStorage.getItem('furniture_session_id');
  if (!sessionId) {
    sessionId = 'session_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('furniture_session_id', sessionId);
  }
  return sessionId;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [updatingItems, setUpdatingItems] = useState(new Set()); // Track items being updated
  const sessionId = getSessionId();

  const fetchCart = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(`${API}/cart/${sessionId}`);
      setCartItems(response.data.items || []);
      setCartTotal(response.data.total || 0);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setIsLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (productId, quantity = 1) => {
    try {
      await axios.post(`${API}/cart`, {
        product_id: productId,
        quantity,
        session_id: sessionId
      });
      await fetchCart();
      return true;
    } catch (error) {
      console.error('Error adding to cart:', error);
      return false;
    }
  };

  const updateCartItem = async (itemId, quantity) => {
    // Mark item as updating
    setUpdatingItems(prev => new Set(prev).add(itemId));
    
    // Optimistic update - update UI immediately
    const previousItems = [...cartItems];
    const previousTotal = cartTotal;
    
    setCartItems(prevItems => 
      prevItems.map(item => {
        if (item.id === itemId) {
          return { ...item, quantity };
        }
        return item;
      })
    );
    
    // Recalculate total optimistically
    const newTotal = cartItems.reduce((sum, item) => {
      if (item.id === itemId) {
        return sum + (item.product?.price || 0) * quantity;
      }
      return sum + (item.product?.price || 0) * item.quantity;
    }, 0);
    setCartTotal(newTotal);

    try {
      await axios.put(`${API}/cart/${itemId}?quantity=${quantity}`);
      // Silently fetch to sync with server (in background)
      const response = await axios.get(`${API}/cart/${sessionId}`);
      setCartItems(response.data.items || []);
      setCartTotal(response.data.total || 0);
      return true;
    } catch (error) {
      console.error('Error updating cart:', error);
      // Revert on error
      setCartItems(previousItems);
      setCartTotal(previousTotal);
      return false;
    } finally {
      // Remove from updating set
      setUpdatingItems(prev => {
        const next = new Set(prev);
        next.delete(itemId);
        return next;
      });
    }
  };

  const removeFromCart = async (itemId) => {
    // Optimistic update - remove from UI immediately
    const previousItems = [...cartItems];
    const previousTotal = cartTotal;
    const itemToRemove = cartItems.find(item => item.id === itemId);
    
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
    
    // Recalculate total optimistically
    if (itemToRemove) {
      setCartTotal(prev => prev - (itemToRemove.product?.price || 0) * itemToRemove.quantity);
    }

    try {
      await axios.delete(`${API}/cart/${itemId}`);
      // Silently fetch to sync with server (in background)
      const response = await axios.get(`${API}/cart/${sessionId}`);
      setCartItems(response.data.items || []);
      setCartTotal(response.data.total || 0);
      return true;
    } catch (error) {
      console.error('Error removing from cart:', error);
      // Revert on error
      setCartItems(previousItems);
      setCartTotal(previousTotal);
      return false;
    }
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Check if a product is in the cart
  const isInCart = (productId) => {
    return cartItems.some(item => item.product_id === productId);
  };

  // Get cart item by product ID
  const getCartItem = (productId) => {
    return cartItems.find(item => item.product_id === productId);
  };

  // Check if a specific item is being updated
  const isItemUpdating = (itemId) => {
    return updatingItems.has(itemId);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      cartTotal,
      cartCount,
      isLoading,
      addToCart,
      updateCartItem,
      removeFromCart,
      fetchCart,
      isInCart,
      getCartItem,
      isItemUpdating
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
