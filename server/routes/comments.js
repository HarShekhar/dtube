const express=require('express');
const router=express.Router();
const {createComment,getCommentsByVideo}=require('../controllers/comments');

const verifyToken=require('../middleware/auth');

router.post('/',verifyToken,createComment);
router.get('/:videoId',getCommentsByVideo);

module.exports=router;