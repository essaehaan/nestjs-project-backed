import React from 'react';
import { NavLink, Link } from 'react-router-dom';

const Navbar: React.FC = () => {
    return (
        <nav style={{ marginBottom: '20px', padding: '20px', boxShadow: '0 2px 4px 0 rgba(0,0,0,0.2)' }}>
            <NavLink to="/home" style={({ isActive }) => ({
                color: isActive ? 'red' : 'black',
                margin: '0 10px'
            })}>Home</NavLink>
            <NavLink to="/about" style={({ isActive }) => ({
                color: isActive ? 'red' : 'black',
                margin: '0 10px'
            })}>About</NavLink>
            <NavLink to="/dashboard" style={({ isActive }) => ({
                color: isActive ? 'red' : 'black',
                margin: '0 10px'
            })}>Dashboard</NavLink>
            <Link to="/profile" >Profile</Link>
            <NavLink to="/counter" style={({ isActive }) => ({
                color: isActive ? 'red' : 'black',
                margin: '0 10px'
            })}>Counter</NavLink>
            <NavLink to="/counterReflection" style={({ isActive }) => ({
                color: isActive ? 'red' : 'black',
                margin: '0 10px'
            })}>Counter Reflection</NavLink>
            <NavLink to="/user" style={({ isActive }) => ({
                color: isActive ? 'red' : 'black',
                margin: '0 10px'
            })}>User</NavLink>
        </nav>
    );
};

export default Navbar;