import { useEffect,useState } from "react";
import { useParams } from "react-router-dom";
import styles from '../styles/Watch.module.css';

function Watch(){
    const {id}=useParams();
    const [video,setVideo]=useState(null);
    const [comments,setComments]=useState([]);
    const [likes,setLikes]=useState(0);
    const [liked,setLiked]=useState(false);
    const [commentText,setCommentText]=useState('');

    useEffect(()=>{
        const getVideo=async()=>{
            const url=await fetch(`http://localhost:5000/api/videos/${id}`);
            const data=await url.json();
            setVideo(data);
        }
        getVideo();
        fetch(`http://localhost:5000/api/videos/${id}/view`,{method:"PATCH"});
        const getComments=async()=>{
            const url=await fetch(`http://localhost:5000/api/comments/${id}`);
            const data=await url.json();
            setComments(data);
        }
        getComments();
        const getLikes=async()=>{
            const url=await fetch(`http://localhost:5000/api/likes/${id}`);
            const data=await url.json();
            setLikes(parseInt(data.count));
        }
        getLikes();
    },[id]);

    const handleLike=async()=>{
        const token=localStorage.getItem('token');
        if(!liked){
            const response=await fetch('http://localhost:5000/api/likes',
            {
                method:'POST',
                headers:{
                    'Content-Type':'application/json',
                    'Authorization':`Bearer ${token}`
                },
                body:JSON.stringify({video_id:id})
            });
            setLikes(likes+1);
            setLiked(true);
        }else{
            const response=await fetch(`http://localhost:5000/api/likes/${id}`,
            {
                method:"DELETE",
                headers:{
                    'Authorization':`Bearer ${token}`
                }
            });
            setLikes(likes-1);
            setLiked(false);
        }
    }

    const handleComment=async()=>{
        const token=localStorage.getItem('token');
        const response=await fetch('http://localhost:5000/api/comments',
        {
            method:'POST',
            headers:{
                'Content-Type':'application/json',
                'Authorization':`Bearer ${token}`
            },
            body:JSON.stringify({text:commentText,video_id:id})
        });
        const newComment=await response.json();
        if(newComment.id){
            setComments([newComment,...comments]);
            setCommentText('');
        }
    }
    if(!video)return <p>Loading...</p>
    return (
        <div className={styles.container}>
            <div className={styles.videoSection}>
                <div className={styles.videoPlayer}>
                    <video src={video.video_url} controls/>
                </div>
                <h2 className={styles.videoTitle}>{video.title}</h2>
                <div className={styles.videoMeta}>
                    <div className={styles.stats}>
                        <span>{video.views} views</span>
                    </div>
                    <button
                        onClick={handleLike}
                        className={`${styles.likeBtn} ${liked ? styles.liked : ''}`}
                    >
                        {liked ? '👎 Unlike' : '👍 Like'} ({likes})
                    </button>
                </div>
                <p className={styles.description}>{video.description}</p>
                <div className={styles.commentsSection}>
                    <h3 className={styles.commentsTitle}>Comments</h3>
                    <div className={styles.commentForm}>
                        <textarea
                            className={styles.commentInput}
                            placeholder="Write a comment..."
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                        />
                        <button className={styles.commentBtn} onClick={handleComment}>
                            Post
                        </button>
                    </div>
                    {comments.map((comment) => (
                        <div key={comment.id} className={styles.comment}>
                            <p className={styles.commentText}>{comment.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Watch;