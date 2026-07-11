import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

function ResetPassword(){
    const {token}=useParams();
    const [newPassword,setNewPassword]=useState('');
    const navigate=useNavigate();
    const [error,setError]=useState('');

    const handleReset=async()=>{
        const response=await fetch(`http://localhost:5000/api/auth/reset-password/${token}`,
        {
            method:"POST",
            headers:{
                "Content-Type":'application/json'
            },
            body:JSON.stringify({newPassword})
        });
        const data=await response.json();
        if(response.ok){
            navigate('/login');
        }else{
            setError(data.message);
        }
    }
    return(
        <div>
            <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e)=>setNewPassword(e.target.value)}
            />
            <button onClick={handleReset}>Submit</button>
            {error && <p>{error}</p>}
        </div>
    )
}

export default ResetPassword;