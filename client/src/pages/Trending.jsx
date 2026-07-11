import { useState,useEffect } from "react";
import {Link} from 'react-router-dom';
import styles from '../styles/Trending.module.css';

function Trending(){
    const [videos,setVideos]=useState([]);
    useEffect(()=>{
        const getVideos=async ()=>{
            const url=await fetch("http://localhost:5000/api/videos/trending");
            const data=await url.json();
            setVideos(data);
        };
        getVideos();
    },[]);

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <span className={styles.fireIcon}>🔥</span>
                <h2 className={styles.title}>Trending</h2>
            </div>
            <div className={styles.list}>
                {videos.map((video, index) => (
                    <Link to={`/watch/${video.id}`} key={video.id}>
                        <div className={styles.trendingItem}>
                            <span className={styles.rank}>#{index + 1}</span>
                            <img src={video.thumbnail} className={styles.thumbnail}/>
                            <div className={styles.info}>
                                <h3 className={styles.videoTitle}>{video.title}</h3>
                                <div className={styles.meta}>
                                    <span>{video.views} views</span>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default Trending;