const express=require('express');
const router=express.Router();
const {getUser,getUserVideos}=require('../controllers/channels');

router.get('/users/:userId',getUserVideos);
router.get('/:id',getUser);

module.exports=router;