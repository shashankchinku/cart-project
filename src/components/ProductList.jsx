import { useCart } from '../context/CartProvider';

const ProductList = ({ products }) => {
  // TASK 1: Get the dispatch function from useCart()
  const { dispatch } = useCart(); // <-- UNCOMMENT AND COMPLETE THIS

  const handleAddToCart = (product) => {
    // TASK 2: Dispatch the ADD_ITEM action with the product payload
    dispatch({ type: 'ADD_ITEM', payload: product });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: '1px solid #ccc',
            padding: '15px',
            borderRadius: '8px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontSize: '24px', marginRight: '10px' }}>
            {product.img}
          </span>
          <span style={{ flex: 1 }}>
            <strong>{product.name}</strong> - ${product.price.toFixed(2)}
          </span>
          <button
            onClick={() => handleAddToCart(product)}
            style={{
              padding: '8px 16px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
