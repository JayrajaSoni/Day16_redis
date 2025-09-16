require('dotenv').config();
const { json } = require('express');
const app = require('./src/app');

const {connectCacheService,cacheInstance} = require('./src/services/cache.service')

connectCacheService()

app.post('/save-data',async (req,res)=>{
    try{
        let {name,age,email} = req.body;

        await cacheInstance.setEx("user",60,JSON.stringify(req.body));
        let savedUser = await cacheInstance.get("user");

        if(!savedUser){
            return res.status(400).json({
                message : "Bad request"
            })
        }

        let parsedUser = JSON.parse(savedUser)

        return res.status(201).json({
            message : "User saved in redis",
            user : parsedUser
        })
    }catch(error){
        console.log("error in save data api",error)
        return res.status(500).json({
            message : "Internal server error",
        })
    }
})


app.listen(process.env.PORT,(req,res)=>{
    console.log(`Server is running on port ${process.env.PORT}`);
})