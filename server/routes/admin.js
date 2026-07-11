const express=require('express');
const router=express.Router();
const {banUser,issueStrike}=require('../controllers/admin');

const verifyToken=require('../middleware/auth');
const isAdmin=require('../middleware/isAdmin');

router.patch('/ban/:userId',verifyToken,isAdmin,banUser);
router.post('/strike/:userId',verifyToken,isAdmin,issueStrike);

module.exports=router;