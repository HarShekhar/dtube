const pool=require('../db');
const nodemailer=require('nodemailer');

const banUser=async(req,res)=>{
    try{
        const userId=req.params.userId;
        const result=await pool.query(
            "UPDATE users SET is_banned=true WHERE id=$1 AND role!='admin' RETURNING *",
            [userId]
        );
        const user=result.rows[0];
        if(!user){
            return res.status(403).json({message:'Cannot ban user'});
        }
        res.status(200).json(user);
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

const issueStrike=async(req,res)=>{
    let result2,user,reason='';
    try{
        const userId=req.params.userId;
        reason=req.body.reason;
        const category=req.body.category;
        const video_id=req.body.video_id;
        const comment_id=req.body.comment_id;
        const adminId=req.user.id;
        console.log('userId:', userId)
        await pool.query('BEGIN');
        const result1=await pool.query(
            "INSERT INTO strikes (user_id,admin_id,reason,category,video_id,comment_id) VALUES ($1,$2,$3,$4,$5,$6)",
            [userId,adminId,reason,category,video_id,comment_id]
        );
        result2=await pool.query(
            "UPDATE users SET strike_count=strike_count+1,is_deactivated=(strike_count+1>=3) WHERE id=$1 RETURNING *",
            [userId]
        );
        await pool.query('COMMIT');
    }catch(dbErr){
        await pool.query('ROLLBACK');
        return res.status(500).json({message:dbErr.message});
    }
    try{
        user=result2.rows[0];
        const email=result2.rows[0].email;
        const strike_count=user.strike_count;
        delete user.password;
        const transporter=nodemailer.createTransport({
            service:'gmail',
            auth:{
                user:process.env.EMAIL,
                pass:process.env.EMAIL_PASSWORD
            }
        });
        if(strike_count==1){
            await transporter.sendMail({
                from:process.env.EMAIL,
                to:email,
                subject:'FIRST WARNING!',
                text:`Your account has received a community guideline strike

                    Reason:
                    ${reason}

                    Current strikes: 1/3

                    Repeated violations may result in account deactivation.

                    - DTube Moderation Team` 
            });
        }else if(strike_count==2){
            await transporter.sendMail({
                from:process.env.EMAIL,
                to:email,
                subject:'SECOND WARNING!',
                text:`Your account has received a community guideline strike

                    Reason:
                    ${reason}

                    Current strikes: 2/3

                    Repeated violations may result in account deactivation.

                    - DTube Moderation Team` 
            });
        }else{
            await transporter.sendMail({
                from:process.env.EMAIL,
                to:email,
                subject:'Your DTube Account Has Been Deactivated',
                text:`Your DTube account has received a third community guideline strike and has now been deactivated.

                    Reason for the latest strike:
                    ${reason}

                    You have reached the maximum limit of 3 strikes. As a result, your account has been disabled and you can no longer access DTube.

                    If you believe this action was taken in error, you may contact the DTube moderation team to request a review.

                    Thank you for helping us keep the DTube community safe.

                   - DTube Moderation Team` 
            });
        }
    }catch(emailErr){
        console.log('Email failed:',emailErr.message);
    }
    res.status(200).json(user);
}

module.exports={banUser,issueStrike};