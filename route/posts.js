const express=require('express')

const {getAllPosts}=require('../controller/posts')



const router = express.Router()


router.get('/',getAllPosts)

module.exports=router