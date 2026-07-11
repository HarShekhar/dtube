const express= require('express');
const app=express();
app.use(express.json());

const cors=require('cors');
app.use(cors());

const authRouter=require('./routes/auth');
app.use('/api/auth',authRouter);

const videosRouter=require('./routes/videos');
app.use('/api/videos',videosRouter);

const commentsRouter=require('./routes/comments');
app.use('/api/comments',commentsRouter);

const likesRouter=require('./routes/likes');
app.use('/api/likes',likesRouter);

const subcriptionsRouter=require('./routes/subscriptions');
app.use('/api/subscriptions',subcriptionsRouter);

const channelsRouter=require('./routes/channels');
app.use('/api/channels',channelsRouter);

const adminRouter=require('./routes/admin');
app.use('/api/admin',adminRouter);

app.get('/',(req,res)=>{
    res.json({message:'DTube server is running'})
});

const PORT=5000;
app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
});