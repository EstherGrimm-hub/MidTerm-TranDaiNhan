import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

function Cart() {
    const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } = useContext(CartContext);
    const { user } = useContext(AuthContext);

    const handleCheckout = () => {
        if (!user) {
            alert("Vui lòng đăng nhập để thanh toán!");
            return;
        }
        if (cart.length === 0) return;
        
        alert(`Thanh toán thành công đơn hàng trị giá $${cartTotal.toLocaleString()}!`);
        clearCart();
    };

    if (cart.length === 0) {
        return (
            <div style={{ textAlign: 'center', marginTop: '50px' }}>
                <h2>Giỏ hàng trống</h2>
                <Link to="/" className="btn btn-primary" style={{ marginTop: '20px', display: 'inline-block' }}>Tiếp tục mua sắm</Link>
            </div>
        );
    }

    return (
        <div>
            <h2>🛒 Giỏ Hàng Của Bạn</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
                {cart.map(item => (
                    <div key={item._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '15px', border: '1px solid #ddd', borderRadius: '8px', background: 'white' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }} />
                            <div>
                                <h3 style={{ margin: '0 0 5px 0' }}>{item.name}</h3>
                                <p style={{ margin: 0, color: '#28a745', fontWeight: 'bold' }}>${item.price.toLocaleString()}</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <button onClick={() => updateQuantity(item._id, -1)} className="btn" style={{ background: '#eee', color: 'black' }}>-</button>
                            <span style={{ fontSize: '18px', fontWeight: 'bold', width: '30px', textAlign: 'center' }}>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item._id, 1)} className="btn" style={{ background: '#eee', color: 'black' }}>+</button>
                            
                            <p style={{ margin: '0 20px', fontWeight: 'bold', width: '80px', textAlign: 'right' }}>
                                ${(item.price * item.quantity).toLocaleString()}
                            </p>
                            
                            <button onClick={() => removeFromCart(item._id)} className="btn btn-danger">Xóa</button>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '30px', padding: '20px', background: 'white', borderRadius: '8px', border: '1px solid #ddd', textAlign: 'right' }}>
                <h3>Tổng cộng: <span style={{ color: '#28a745', fontSize: '28px' }}>${cartTotal.toLocaleString()}</span></h3>
                <button onClick={handleCheckout} className="btn btn-primary" style={{ fontSize: '18px', padding: '10px 20px', marginTop: '10px' }}>
                    💳 Tiến Hành Thanh Toán
                </button>
            </div>
        </div>
    );
}

export default Cart;