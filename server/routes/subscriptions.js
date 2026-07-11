const express=require('express');
const router=express.Router();
const {subscribe,unsubscribe,getSubscriberCount}=require('../controllers/subscriptions');

const verifyToken=require('../middleware/auth');

router.post('/',verifyToken,subscribe);
router.delete('/:channel_id',verifyToken,unsubscribe);
router.get('/:channel_id',getSubscriberCount);

module.exports=router;