import { useState } from 'react';
import {Link} from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/Navbar.module.css';

function Navbar({token,setToken}){
    const navigate=useNavigate();
    function handleLogout(){
        localStorage.removeItem('token');
        setToken(null);
        navigate('/login')
    }
    return(
        <nav className={styles.navbar}>
            <h1 className={styles.logo}>DTube</h1>
            <div className={styles.navLinks}>
                <Link to='/' className={styles.navLink}>Home</Link>
                <Link to='/trending' className={styles.navLink}>Trending</Link>
                {token ? (
                    <>
                        <Link to='/upload' className={styles.uploadBtn}>Upload</Link>
                        <button onClick={handleLogout} className={styles.logoutBtn}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to='/login' className={styles.loginBtn}>Login</Link>
                        <Link to='/register' className={styles.loginBtn}>Register</Link>
                    </>
                )}
            </div>
        </nav>
    )
}

export default Navbar;