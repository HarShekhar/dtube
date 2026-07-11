const pool=require('../db');
const createComment=async(req,res)=>{
    try{
        const text=req.body.text;
        const video_id=req.body.video_id;
        const user_id=req.user.id;
        const result=await pool.query(
            'INSERT INTO comments(text,video_id,user_id) VALUES  ($1,$2,$3) RETURNING *',
            [text,video_id,user_id]
        );
        const comment=result.rows[0];
        res.status(201).json(comment);
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

const getCommentsByVideo=async (req,res)=>{
    try{
        const videoId=req.params.videoId;
        const result=await pool.query(
            "SELECT * FROM comments WHERE video_id=$1 ORDER BY created_at DESC",
            [videoId]
        );
        res.status(200).json(result.rows);
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

module.exports={createComment,getCommentsByVideo};