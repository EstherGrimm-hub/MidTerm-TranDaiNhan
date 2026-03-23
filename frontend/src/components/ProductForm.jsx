import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../api/axiosClient';

function ProductForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        name: '', category: '', price: '', image: '', stock: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (id) {

            api.get(`/products/${id}`)
               .then(res => setFormData(res.data))
               .catch(() => setError('Không tải được dữ liệu sản phẩm.'));
        }
    }, [id]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (id) {
                await api.put(`/products/${id}`, formData);
            } else {
                await api.post('/products', formData);
            }
            navigate('/'); 
        } catch (err) {
            setError(err.response?.data?.message || 'Lỗi xử lý yêu cầu');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '500px', margin: 'auto' }}>
            <h2>{id ? 'Edit Product' : 'Add New Product'}</h2>
            {error && <div className="error">{error}</div>}
            
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Product Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Category *</label>
                    <input type="text" name="category" value={formData.category} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Price ($) *</label>
                    <input type="number" name="price" value={formData.price} onChange={handleChange} min="0.1" step="0.1" required />
                </div>
                <div className="form-group">
                    <label>Stock *</label>
                    <input type="number" name="stock" value={formData.stock} onChange={handleChange} min="0" required />
                </div>
                <div className="form-group">
                    <label>Image URL *</label>
                    <input type="text" name="image" value={formData.image} onChange={handleChange} required />
                </div>
                
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Processing...' : 'Save Product'}
                    </button>
                    <Link to="/" className="btn btn-danger">Cancel</Link>
                </div>
            </form>
        </div>
    );
}

export default ProductForm;