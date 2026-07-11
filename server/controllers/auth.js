const pool= require('../db');
const bcrypt=require('bcrypt');
const crypto=require('crypto');
const jwt=require('jsonwebtoken');
const nodemailer=require('nodemailer');

const register=async(req,res)=>{
    try{
        const username=req.body.username;
        const email=req.body.email;
        const password=req.body.password;
        const hashedPassword= await bcrypt.hash(password,10);
        const result=await pool.query(
            "INSERT INTO users (username,email,password) VALUES ($1,$2,$3) RETURNING *",
            [username,email,hashedPassword]
        );
        const user=result.rows[0];
        delete user.password;
        res.status(201).json(user);
    }catch(err){
        if(err.code==='23505'){
            if(err.constraint.includes('email')){
                return res.status(400).json({message:'Email already registered'});
            }else if(err.constraint.includes('username')){
                return res.status(400).json({message:'Username already taken'});
            }
            else{
                return res.status(500).json({message: err.message});
            }
        }
        return res.status(500).json({message: err.message});
    }
}

const login=async(req,res)=>{
    try{
        const email=req.body.email;
        const password=req.body.password;
        const result=await pool.query(
        'SELECT * FROM users WHERE email=$1',
        [email] 
        );
        const user=result.rows[0];
        if(!user){
            return res.status(401).json({message:'Invalid credentials'});
        }
        const is_banned=user.is_banned;
        const is_deactivated=user.is_deactivated;
        if(is_deactivated){
            return res.status(403).json({message:'Account is Deactivated'});
        }
        if(is_banned){
            return res.status(403).json({message:'User is Banned'});
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(isMatch){
            const token=jwt.sign(
                {id:user.id,role:user.role},
                process.env.JWT_SECRET,
                {expiresIn:'7d'}
            );
            res.json({message:'Login Successful',token});
        }else{
            res.status(401).json({message:'Wrong Password'});
        }
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

const forgotPassword=async(req,res)=>{
    try{
        const email=req.body.email;
        const result=await pool.query(
            "SELECT username FROM users WHERE email=$1",
            [email]
        );
        const user=result.rows[0];
        if(!user){
            return res.status(404).json({message:"User not found"});
        }
        const token=crypto.randomBytes(32).toString('hex');
        const expiry=new Date(Date.now()+3600000);
        const result2=await pool.query(
            "UPDATE users SET reset_token=$1,reset_token_expiry=$2 WHERE email=$3",
            [token,expiry,email]
        );
        const transporter=nodemailer.createTransport({
            service:'gmail',
            auth:{
                user:process.env.EMAIL,
                pass:process.env.EMAIL_PASSWORD
            }
        });
        await transporter.sendMail({
            from:process.env.EMAIL,
            to:email,
            subject:'DTube Password Reset',
            text:`Reset your Password: http://localhost:5173/reset-password/${token}`
        })
        res.json({message:'Password reset email sent'});
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

const resetPassword=async(req,res)=>{
    try{
        const token=req.params.token;
        const newPassword=req.body.newPassword;
        const result=await pool.query(
            "SELECT * FROM users WHERE reset_token=$1 AND reset_token_expiry>NOW()",
            [token]
        );
        const user=result.rows[0];
        if(!user){
            return res.status(400).json({message:"User not found"});
        }
        const hashedNewPassword=await bcrypt.hash(newPassword,10);
        const result2=await pool.query(
            "UPDATE users SET password=$1,reset_token=NULL,reset_token_expiry=NULL WHERE id=$2",
            [hashedNewPassword,user.id]
        );
        res.status(200).json({message:"Successfully reset password"});
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

module.exports={register,login,forgotPassword,resetPassword};