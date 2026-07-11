import {useState,useEffect} from 'react';
import { useParams } from 'react-router-dom';
import VideoCard from '../components/VideoCard';
import styles from '../styles/Channel.module.css';

function Channel(){
    const {userId}=useParams();
    const [user,setUser]=useState();
    const [videos,setVideos]=useState([]);
    const [subscriberCount,setSubscriberCount]=useState(0);
    const [subscribed,setSubscribed]=useState(false);
    
    useEffect(()=>{
        const getUser=async()=>{
            const url=await fetch(`http://localhost:5000/api/channels/${userId}`);
            const data=await url.json();
            setUser(data);
        }
        getUser();
        const getVideos=async()=>{
            const url=await fetch(`http://localhost:5000/api/channels/users/${userId}`);
            const data=await url.json();
            setVideos(data);
        }
        getVideos();
        const getSubscriberCount=async()=>{
            const url=await fetch(`http://localhost:5000/api/subscriptions/${userId}`);
            const data=await url.json();
            setSubscriberCount(parseInt(data.count));
        }
        getSubscriberCount();
    },[userId]);

    const handleSubscribe=async()=>{
        const token=localStorage.getItem('token');
        if(!subscribed){
            const response=await fetch('http://localhost:5000/api/subscriptions',
            {
                method:'POST',
                headers:{
                    'Content-Type':'application/json',
                    'Authorization':`Bearer ${token}`
                },
                body:JSON.stringify({channel_id:userId})
            });
            setSubscriberCount(subscriberCount+1);
            setSubscribed(true);
        }else{
            const response=await fetch(`http://localhost:5000/api/subscriptions/${userId}`,
            {
                method:'DELETE',
                headers:{
                    'Authorization':`Bearer ${token}`
                }
            });
            setSubscriberCount(subscriberCount-1);
            setSubscribed(false);
        }
    }

    if(!user){
        return <p>Loading...</p>
    }
    return(
        <div className={styles.container}>
            <div className={styles.banner}/>
            <div className={styles.channelInfo}>
                <div className={styles.avatar}>
                    {user.username[0].toUpperCase()}
                </div>
                <div className={styles.channelMeta}>
                    <h2 className={styles.channelName}>{user.username}</h2>
                    <p className={styles.subscriberCount}>{subscriberCount} subscribers</p>
                    <button onClick={handleSubscribe} className={`${styles.subscribeBtn} ${subscribed? styles.subscribed:''}`}>
                        {subscribed?'Unsubscribe':'Subscribe'}
                    </button>
                </div>
            </div>
            <h3 className={styles.videoTitle}>Videos</h3>
            <div className={styles.grid}>
                {videos.map((video)=>(
                    <VideoCard key={video.id} video={video}/>
                ))}
            </div>
        </div>
    )
}

export default Channel;