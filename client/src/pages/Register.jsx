import  {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/Auth.module.css';

function Register(){
    const [username,setUsername]=useState('');
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [error,setError]=useState('');
    const navigate=useNavigate();

    const handleRegister=async ()=>{
        const response=await fetch('http://localhost:5000/api/auth/register',
            {
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify({username,email,password})
            });
        const data=await response.json();
        if(response.ok){
            navigate('/login');
        }else{
            setError(data.message);
        }
            
    }

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.logo}>DTube</h1>
                <h2 className={styles.title}>Register for best content</h2>
                <div className={styles.form}>
                    <input className={styles.input}
                        type="text"
                        placeholder='Username'
                        value={username}
                        onChange={(e)=>setUsername(e.target.value)}
                    />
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
                        onChange={(e)=>setPassword(e.target.value)}
                    />
                    <button className={styles.submitBtn} onClick={handleRegister}>Register</button>
                    {error && <p className={styles.error}>{error}</p>}
                </div>
            </div>
        </div>
    )
}

export default Register;