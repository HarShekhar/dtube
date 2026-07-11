import { useState,useEffect } from "react";
import VideoCard from "../components/VideoCard";
import styles from '../styles/Home.module.css';

function Home(){
    const [videos,setVideos]=useState([]);
    useEffect(()=>{
        const getVideos=async ()=>{
            const url=await fetch("http://localhost:5000/api/videos");
            const data=await url.json();
            setVideos(data);
        };
        getVideos();
    },[]);
    return(
        <div className={styles.container}>
            <h2 className={styles.title}>Latest Videos</h2>
            <div className={styles.grid}>
                {videos.map((video)=>(
                    <VideoCard key={video.id} video={video}/>
                ))}
            </div>
        </div>
    )
}

export default Home;