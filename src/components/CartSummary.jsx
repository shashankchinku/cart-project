import { useState } from 'react';
import { useCart } from '../context/CartProvider';

export const CartSummary = () => {
  // TASK 1: Get state and dispatch
  // const { state, dispatch } = useCart();
  const { state, dispatch } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  // TASK 2: Extract cart and discountActive from state
  // const { cart, discountActive } = state;
  const { cart, discountActive } = state;

  // TASK 3: Calculate total items and total price
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // TASK 4: Apply discount if active
  const finalPrice = discountActive ? totalPrice * 0.9 : totalPrice;

  const handleCheckout = () => {
    if (state.cart.length === 0) return;
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      alert('Order have been placed successfully', 2000);
      dispatch({ type: 'CLEAR_CART' });
    });
  };

  const handleToggleDiscount = () => {
    // TASK 5: Dispatch TOGGLE_DISCOUNT (no payload needed)
    // dispatch({ type: 'TOGGLE_DISCOUNT' });/
    dispatch({ type: 'TOGGLE_DISCOUNT' });
  };

  return (
    <div
      style={{
        marginTop: '20px',
        padding: '16px',
        borderTop: '2px solid #333',
        backgroundColor: '#f9f9f9',
        borderRadius: '6px',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '8px',
        }}
      >
        <span>Total Items:</span>
        <strong>{totalItems}</strong>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '8px',
        }}
      >
        <span>Subtotal:</span>
        <strong>${totalPrice.toFixed(2)}</strong>
      </div>

      {discountActive && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            color: 'green',
            marginBottom: '8px',
          }}
        >
          <span>Discount (10%):</span>
          <strong>-${(totalPrice * 0.1).toFixed(2)}</strong>
        </div>
      )}

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '20px',
          marginBottom: '12px',
        }}
      >
        <span>Final Total:</span>
        <strong>${finalPrice.toFixed(2)}</strong>
      </div>

      <button
        onClick={handleToggleDiscount}
        style={{
          padding: '10px 20px',
          backgroundColor: discountActive ? '#28a745' : '#ffc107',
          color: discountActive ? 'white' : '#333',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          width: '100%',
          fontWeight: 'bold',
        }}
      >
        {discountActive ? '✅ Discount Applied' : '🎯 Apply 10% Discount'}
      </button>
      <button
        onClick={handleCheckout}
        disabled={state.cart.length === 0 || isCheckingOut}
        style={{
          padding: '10px 20px',
          backgroundColor: discountActive ? '#28a745' : '#ffc107',
          color: discountActive ? 'white' : '#333',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          width: '100%',
          fontWeight: 'bold',
        }}
      >
        {isCheckingOut ? 'Processing...' : 'Checkout'}
      </button>
    </div>
  );
};
