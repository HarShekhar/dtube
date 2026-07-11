const pool=require('../db');
const likeVideo=async(req,res)=>{
    try{
        const video_id=req.body.video_id;
        const user_id=req.user.id;
        const result=await pool.query(
            "INSERT INTO likes (user_id,video_id) VALUES ($1,$2) RETURNING *",
            [user_id,video_id]
        );
        res.status(201).json(result.rows[0]);
    }catch(err){
        if(err.code==='23505'){
            res.status(400).json({message:"Already Liked"});
        }
        else res.status(500).json({message:err.message});
    }
}

const unlikeVideo=async (req,res)=>{
    try{
        const video_id=req.params.video_id;
        const user_id=req.user.id;
        const result=await pool.query(
            "DELETE FROM likes WHERE user_id=$1 AND video_id=$2",
            [user_id,video_id]
        );
        res.status(200).json({message:"Unliked the video"});
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

const getLikeCount=async (req,res)=>{
    try{
        const video_id=req.params.video_id;
        const result=await pool.query(
            "SELECT COUNT(*) FROM likes WHERE video_id=$1",
            [video_id]
        );
        res.status(200).json(result.rows[0]);
    }catch(err){
        res.status(500).json({message:err.message});
    }

}

module.exports={likeVideo,unlikeVideo,getLikeCount};