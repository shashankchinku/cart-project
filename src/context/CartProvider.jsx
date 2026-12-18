import { useContext, useEffect, useReducer } from 'react';
import { CartContext } from './cartContext';
import { cartReducer } from '../reducer/cartReducer';

//2.Create Context provider component
export const CartProvider = ({ children }) => {
  const getInitialState = () => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : { cart: [], discountActive: false };
  };

  const [state, dispatch] = useReducer(cartReducer, null, getInitialState);
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state));
  }, [state]);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

//3.Create custom use context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be within Cart Context');
  }
  return context;
};
