import './App.css';
import { Cart } from './components/Cart';
import { CartSummary } from './components/CartSummary';
import ProductList from './components/ProductList';
import { products } from './product';

function App() {
  return (
    <div style={{ display: 'flex', gap: '50px', padding: '20px' }}>
      <div style={{ flex: 1 }}>
        <h2>Product</h2>
        <ProductList products={products}></ProductList>
      </div>
      <div style={{ flex: 1 }}>
        <h2>Shopping Cart</h2>
        <Cart />
        <CartSummary />
      </div>
    </div>
  );
}

export default App;
