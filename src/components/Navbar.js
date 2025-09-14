// src/components/Navbar.js

import React from 'react';
import { Link, useNavigate } from 'react-router-dom'; 
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate(); 

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login'); 
    };

    const token = localStorage.getItem('token'); 

    return (
        <nav className="navbar">
            <Link to="/" className="logo">Movie Review</Link>
            <div className="nav-links">
                <Link to="/movies">Movies</Link>
                {token ? (
                    <button onClick={handleLogout} className="logout-btn">
                        Logout
                    </button>
                ) : ( 
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;