const pool=require('../db');

const createVideo=async(req,res)=>{
    try{
        const title=req.body.title;
        const description=req.body.description;
        const thumbnail=req.body.thumbnail;
        const video_url=req.body.video_url;
        const user_id=req.user.id;
        const result=await pool.query(
            "INSERT INTO videos (title,description,thumbnail,video_url,user_id) VALUES ($1,$2,$3,$4,$5) RETURNING *",
            [title,description,thumbnail,video_url,user_id]
        );
        const video=result.rows[0];
        res.status(201).json(video);
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

const getAllVideos=async(req,res)=>{
    try{    
        const result=await pool.query(
            "SELECT * FROM videos WHERE is_published=true ORDER BY uploaded_at DESC"
        );
        res.status(200).json(result.rows);
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

const videoId=async(req,res)=>{
    try{
        const id=req.params.id;
        const result=await pool.query(
            "SELECT * FROM videos WHERE id=$1",
            [id]
        );
        const video=result.rows[0];
        if(!video){
            return res.status(404).json({message:"Video Not Found"});
        }
        res.status(200).json(video);

    }catch(err){
        res.status(500).json({message:err.message});
    }
}

const incrementView=async(req,res)=>{
    try{
        const id=req.params.id;
        const result=await pool.query(
            "UPDATE videos SET views=views+1 WHERE id=$1 RETURNING *",
            [id]
        );
        res.status(200).json(result.rows[0]);
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

const getTrendingVideos=async(req,res)=>{
    try{    
        const result=await pool.query(
            "SELECT * FROM videos WHERE is_published=true ORDER BY views DESC"
        );
        res.status(200).json(result.rows);
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

const updateVideo=async(req,res)=>{
    try{
        const id=req.params.id;
        const title=req.body.title;
        const description=req.body.description;
        const thumbnail=req.body.thumbnail;
        const user_id=req.user.id;
        const result=await pool.query(
            "UPDATE videos SET title=COALESCE($1,title),description=COALESCE($2,description),thumbnail=COALESCE($3,thumbnail) WHERE id=$4 AND user_id=$5 RETURNING *",
            [title,description,thumbnail,id,user_id]
        );
        const video=result.rows[0];
        if(!video){
            return res.status(403).json({message:"You are not allowed to do this"});
        }
        res.status(200).json(video);
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

const deleteVideo=async(req,res)=>{
    try{
        const id=req.params.id;
        const user_id=req.user.id;
        const result=await pool.query(
            "DELETE FROM videos WHERE id=$1 AND user_id=$2 RETURNING *",
            [id,user_id]
        );
        const video=result.rows[0];
        if(!video){
            return res.status(403).json({message:"You are not allowed to do this"});
        }
        res.status(200).json(video);
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

module.exports={createVideo,getAllVideos,videoId,incrementView,getTrendingVideos,updateVideo,deleteVideo};