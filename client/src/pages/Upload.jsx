import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from '../styles/Upload.module.css';

function Upload(){
    const [title,setTitle]=useState('');
    const [description,setDescription]=useState('');
    const [thumbnail,setThumbnail]=useState('');
    const [video_url,setVideo_url]=useState('');
    const [error,setError]=useState('');
    const navigate=useNavigate();

    const handleUpload=async()=>{
        const token=localStorage.getItem('token');
        const response=await fetch('http://localhost:5000/api/videos',
        {
            method:'POST',
            headers:{
                "Content-Type":'application/json',
                "Authorization":`Bearer ${token}`
            },
            body:JSON.stringify({title,description,thumbnail,video_url})
        });
        const data=await response.json();
        if(data.id){
            navigate('/');
        }else{
            setError(data.message);
        }
    }

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h2 className={styles.title}>Upload Here</h2>
                <div className={styles.form}>
                    <input className={styles.input}
                        type="text"
                        placeholder='Title'
                        value={title}
                        onChange={(e)=>setTitle(e.target.value)}
                    />
                    <textarea 
                        placeholder='Description'
                        value={description}
                        onChange={(e)=>setDescription(e.target.value)}
                    />
                    <input className={styles.input}
                        type="text"
                        placeholder='Thumbnail'
                        value={thumbnail}
                        onChange={(e)=>setThumbnail(e.target.value)}
                    />
                    <input className={styles.input}
                        type="text"
                        placeholder='Video URL'
                        value={video_url}
                        onChange={(e)=>setVideo_url(e.target.value)}
                    />
                    <button className={styles.submitBtn} onClick={handleUpload}>Upload</button>
                    {error && <p className={styles.error}>{error}</p>}
                </div>
            </div>
        </div>
    )
}

export default Upload;