import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { CartProvider, CartContext } from './context/CartContext'; 
import { useContext } from 'react';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import ProductForm from './components/ProductForm';
import Login from './components/Login';
import Register from './components/Register';
import Cart from './components/Cart'; 
import './App.css';

function Navbar() {
    const { user, logout } = useContext(AuthContext);
    const { cartCount } = useContext(CartContext);
    
    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', paddingBottom: '10px', borderBottom: '2px solid #ddd' }}>
            <Link to="/" style={{ textDecoration: 'none', color: '#333' }}>
                <h1>Quản lý Cửa Hàng</h1>
            </Link>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                {user?.role !== 'admin' && (
                    <Link to="/cart" className="btn btn-edit" style={{ display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold' }}>
                        Giỏ hàng {cartCount > 0 && <span style={{ background: 'red', color: 'white', padding: '2px 8px', borderRadius: '50%', fontSize: '12px' }}>{cartCount}</span>}
                    </Link>
                )}

                {user ? (
                    <span>
                        Xin chào, <strong>{user.username}</strong> ({user.role}) 
                        <button onClick={logout} className="btn btn-danger" style={{ marginLeft: '15px' }}>Đăng xuất</button>
                    </span>
                ) : (
                    <span>
                        <Link to="/login" className="btn btn-primary">Đăng nhập</Link>
                    </span>
                )}
            </div>
        </div>
    );
}

function App() {
  return (
    <AuthProvider>
        <CartProvider>
            <Router>
                <div className="container">
                    <Navbar />
                    <Routes>
                        <Route path="/" element={<ProductList />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/cart" element={<Cart />} /> 
                        <Route path="/detail/:id" element={<ProductDetail />} />
                        <Route path="/add" element={<ProductForm />} />
                        <Route path="/edit/:id" element={<ProductForm />} />
                    </Routes>
                </div>
            </Router>
        </CartProvider>
    </AuthProvider>
  );
}

export default App;