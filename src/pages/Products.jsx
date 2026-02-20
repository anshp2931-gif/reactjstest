import React, { useState, useEffect, useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(res => {
                if (!res.ok) throw new Error("Failed to fetch products");
                return res.json();
            })
            .then(data => {
                setProducts(data);
                setFilteredProducts(data);
                // Extract unique categories
                const uniqueCats = ['All', ...new Set(data.map(item => item.category))];
                setCategories(uniqueCats);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    const handleFilter = (cat) => {
        if (cat === 'All') {
            setFilteredProducts(products);
        } else {
            setFilteredProducts(products.filter(p => p.category === cat));
        }
    };

    if (loading) return <div className="loader">Loading products...</div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <div className="container">
            <div className="filter-section">
                <label>Filter by Category: </label>
                <select onChange={(e) => handleFilter(e.target.value)}>
                    {categories.map(cat => (
                        <option key={cat} value={cat}>{cat.toUpperCase()}</option>
                    ))}
                </select>
            </div>

            <div className="product-grid">
                {filteredProducts.map(product => (
                    <div key={product.id} className="card">
                        <img src={product.image} alt={product.title} />
                        <h3>{product.title.substring(0, 25)}...</h3>
                        <p className="category">{product.category}</p>
                        <p className="price">${product.price}</p>
                        <button onClick={() => addToCart(product)}>Add to Cart</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Products;