const pool=require('../db');
const subscribe=async (req,res)=>{
    try{
        const subscriber_id=req.user.id;
        const channel_id=req.body.channel_id;
        if(subscriber_id===channel_id){
            return res.status(400).json({message:"Cannot Subscribe to yourself"});
        }
        const result=await pool.query(
            'INSERT INTO subscriptions (subscriber_id,channel_id) VALUES ($1,$2) RETURNING *',
            [subscriber_id,channel_id]
        );
        res.status(201).json(result.rows[0]);
    }catch(err){
        if(err.code==='23505'){
            res.status(400).json({message:"Already Subscribed"});
        }
        else{
            res.status(500).json({message:err.message});
        }
    }
}

const unsubscribe=async(req,res)=>{
    try{
        const subsciber_id=req.user.id;
        const channel_id=req.params.channel_id;
        const result=await pool.query(
            "DELETE FROM subscriptions WHERE subscriber_id=$1 AND channel_id=$2",
            [subsciber_id,channel_id]
        );
        res.status(200).json({message:"Unsubscribed the channel"});
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

const getSubscriberCount=async (req,res)=>{
    try{
        const channel_id=req.params.channel_id;
        const result=await pool.query(
            'SELECT COUNT(*) FROM subscriptions WHERE channel_id=$1',
            [channel_id]
        );
        res.status(200).json(result.rows[0]);
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

module.exports={subscribe,unsubscribe,getSubscriberCount};