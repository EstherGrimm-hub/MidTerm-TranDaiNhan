import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axiosClient';

function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                const res = await api.get(`/products/${id}`);
                setProduct(res.data);
            } catch (err) {
                setError('No product found (404)');
            } finally {
                setLoading(false);
            }
        };
        fetchDetail();
    }, [id]);

    if (loading) return <div className="loading">Loading...</div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <div>
            <h2>Product Detail</h2>
            {product && (
                <div style={{ display: 'flex', gap: '30px' }}>
                    <img src={product.image} alt={product.name} style={{ width: '300px', borderRadius: '8px' }} />
                    <div>
                        <h2>{product.name}</h2>
                        <p><strong>Category:</strong> {product.category}</p>
                        <p><strong>Price:</strong> ${product.price}</p>
                        <p><strong>Stock:</strong> {product.stock}</p>
                        <br/>
                        <Link to="/" className="btn btn-primary">Back to List</Link>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ProductDetail;