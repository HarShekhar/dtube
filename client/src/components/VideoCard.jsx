import {Link} from 'react-router-dom';
import styles from '../styles/VideoCard.module.css';
function VideoCard({video}){
    return(
        <div className={styles.card}>
            <Link to={`/channel/${video.user_id}`} className={styles.channelLink}>View Channel</Link>
            <Link to={`/watch/${video.id}`}>
                <img src={video.thumbnail} className={styles.thumbnail}/>
                <div className={styles.info}>
                    <h2 className={styles.videoTitle}>{video.title}</h2>
                    <div className={styles.meta}>
                        <span>{video.views} views</span>
                    </div>
                </div>
            </Link>
        </div>
    )
}

export default VideoCard;