const express=require('express');
const router=express.Router();
const {likeVideo,unlikeVideo,getLikeCount}=require('../controllers/likes');

const verifyToken = require('../middleware/auth');

router.post('/',verifyToken,likeVideo);
router.delete('/:video_id',verifyToken,unlikeVideo);
router.get('/:video_id',getLikeCount);

module.exports=router;