import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
    const { cart } = useContext(CartContext);

    return (
        <nav className="navbar">
            <h1>MiniStore</h1>
            <div className="links">
                <NavLink to="/">Products</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/cart" className="cart-link">
                    Cart <span>({cart.length})</span>
                </NavLink>
            </div>
        </nav>
    );
};

export default Navbar;