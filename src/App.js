import './App.css';
import { Routes, Route, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { CartProvider } from './context/CartContext';

import Home from './pages/Home';
import About from './pages/About';
import Register from './pages/Register';
import Cart from './pages/Cart';   // ✅ new



function App() {
  return (
    <CartProvider>
      <div>
        <h1 style={{ textAlign: 'center' }}>Zaraa Medical online</h1>

        <nav>
          <ul style={{ listStyleType: 'none', display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <li><Link to='/home'>HOME</Link></li>
            <li><Link to='/about'>TABLETS</Link></li>
            <li><Link to='/register'>CONTACT US</Link></li>
            <li><Link to='/my-cart'>MY CART</Link></li> 
          </ul>
        </nav>

        <Routes>
          <Route path='/home' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/register' element={<Register />} />
          <Route path='/my-cart' element={<Cart />} /> 
          <Route path='/' element={<Home />} />
        </Routes>
      </div>
    </CartProvider>
  );
}

export default App;
