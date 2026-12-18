import { useCart } from '../context/CartProvider';

export const Cart = () => {
  // TASK 1: Get both state and dispatch from useCart()
  const { state, dispatch } = useCart(); // <-- UNCOMMENT

  console.log('useCart', useCart());
  // TASK 2: Extract the cart array from state
  const { cart } = state; // <-- UNCOMMENT

  const handleIncrease = (productId) => {
    // TASK 3: Dispatch INCREASE with productId
    // dispatch({ type: 'INCREASE', payload: productId });
    dispatch({ type: 'INCREASE', payload: { id: productId } });
  };

  const handleDecrease = (productId) => {
    // TASK 4: Dispatch DECREASE with productId
    // dispatch({ type: 'DECREASE', payload: productId });
    dispatch({ type: 'DECREASE', payload: { id: productId } });
  };

  const handleRemove = (productId) => {
    // TASK 5: Dispatch REMOVE_ITEM with productId
    // dispatch({ type: 'REMOVE_ITEM', payload: productId });
    dispatch({ type: 'REMOVE_ITEM', payload: { id: productId } });
  };

  // TASK 6: If cart is empty, show a friendly message
  if (cart.length === 0) {
    return <p>Your cart is empty.</p>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            border: '1px solid #ddd',
            padding: '12px',
            borderRadius: '6px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          <span style={{ flex: '2', minWidth: '100px' }}>
            <strong>{item.name}</strong>
          </span>

          <span style={{ flex: '1', minWidth: '60px' }}>
            ${item.price.toFixed(2)} each
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={() => handleDecrease(item.id)}
              style={{
                padding: '4px 10px',
                backgroundColor: '#f0f0f0',
                border: '1px solid #ccc',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              –
            </button>
            <span
              style={{
                fontWeight: 'bold',
                minWidth: '20px',
                textAlign: 'center',
              }}
            >
              {item.quantity}
            </span>
            <button
              onClick={() => handleIncrease(item.id)}
              style={{
                padding: '4px 10px',
                backgroundColor: '#f0f0f0',
                border: '1px solid #ccc',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              +
            </button>
          </div>

          <span style={{ flex: '1', minWidth: '80px', textAlign: 'right' }}>
            <strong>${(item.quantity * item.price).toFixed(2)}</strong>
          </span>

          <button
            onClick={() => handleRemove(item.id)}
            style={{
              padding: '4px 12px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              marginLeft: '8px',
            }}
          >
            ✕ Remove
          </button>
        </div>
      ))}
    </div>
  );
};
