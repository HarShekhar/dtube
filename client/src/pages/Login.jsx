import  {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import styles from '../styles/Auth.module.css';

function Login({setToken}){
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [error,setError]=useState('');
    const navigate=useNavigate();

    const handleLogin=async ()=>{
        const response=await fetch('http://localhost:5000/api/auth/login',
            {
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify({email,password})
            });
        const data=await response.json();
        if(data.token){
            localStorage.setItem('token',data.token);
            setToken(data.token);
            navigate('/');
        }else{
            setError(data.message);
        }
    }

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.logo}>DTube</h1>
                <h2 className={styles.title}>Welcome Back</h2>
                <div className={styles.form}>
                    <input className={styles.input} 
                        type="email"
                        placeholder='Email'
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                    />
                    <input className={styles.input}
                        type="password"
                        placeholder='Password'
                        value={password}
                        onChange={(p)=>setPassword(p.target.value)}
                    />
                    <button className={styles.submitBtn} onClick={handleLogin}>Login</button>
                    <Link className={styles.forgotLink} to='/forgot-password'>Forgot your password?</Link>
                    {error && <p className={styles.error}>{error}</p>}
                </div>
            </div>
        </div>
    )
}

export default Login;