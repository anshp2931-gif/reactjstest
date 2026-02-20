import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Cart = () => {
    const { cart, removeFromCart } = useContext(CartContext);

    const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

    if (cart.length === 0) return <div className="empty-cart"><h2>Your cart is empty.</h2></div>;

    return (
        <div className="container">
            <h2>Your Shopping Cart</h2>
            <div className="cart-list">
                {cart.map(item => (
                    <div key={item.id} className="cart-item">
                        <img src={item.image} alt={item.title} />
                        <div>
                            <h4>{item.title}</h4>
                            <p>${item.price}</p>
                            <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="cart-summary">
                <h3>Total Items: {cart.length}</h3>
                <h3>Total Price: ${totalPrice.toFixed(2)}</h3>
            </div>
        </div>
    );
};

export default Cart;