const pool=require('../db');
const getUser=async(req,res)=>{
    try{
        const id=req.params.id;
        const result=await pool.query(
            "SELECT username,profile_pic,created_at FROM users WHERE id=$1",
            [id]
        );
        const user=result.rows[0];
        if(!user){
            return res.status(404).json({message:'User not found'});
        }
        res.status(200).json(user);
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

const getUserVideos=async (req,res)=>{
    try{
        const userId=req.params.userId;
        const result=await pool.query(
            "SELECT * FROM videos WHERE user_id=$1 AND is_published=TRUE",
            [userId]
        );
        res.status(200).json(result.rows);
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

module.exports={getUser,getUserVideos};