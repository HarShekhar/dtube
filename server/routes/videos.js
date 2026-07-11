const express=require('express');
const router=express.Router();
const {createVideo,getAllVideos,videoId,incrementView,getTrendingVideos,updateVideo,deleteVideo}=require('../controllers/videos');

const verifyToken = require('../middleware/auth');

router.post('/',verifyToken,createVideo);
router.get('/',getAllVideos);
router.get('/trending',getTrendingVideos);
router.get('/:id',videoId);
router.patch('/:id',verifyToken,updateVideo);
router.delete('/:id',verifyToken,deleteVideo);
router.patch('/:id/view',incrementView);

module.exports=router;