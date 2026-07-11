import { useState } from "react";

function ForgotPassword(){
    const [email,setEmail]=useState('');
    const [error,setError]=useState('');
    const [success,setSuccess]=useState('');

    const handleForgot=async()=>{
        const response=await fetch('http://localhost:5000/api/auth/forgot-password',
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({email})
        });
        const data=await response.json();
        if(response.ok){
            setSuccess("Check your email!");
        }else{
            setError(data.message);
        }
    }
    return(
        <div>
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
            />
            <button onClick={handleForgot}>Submit</button>
            {success && <p>{success}</p>}
            {error && <p>{error}</p>}
        </div>
    )
}

export default ForgotPassword;