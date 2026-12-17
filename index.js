const express = require('express');

const bookRouter=require('./route/books')

require('dotenv').config()
const cors=require('cors')
const morgan=require('morgan')
const app= express();
const PORT=process.env.PORT || 3000
const mongoose=require('mongoose')




let books=[
    {id:1,title:"Atomic Habits",Author:"james"},
    {id:1,title:"Atomic Habits",Author:"james"},
]

app.use(express.json())
app.use(cors(
{
    origin:["http://localhost:3000"]
}
))

app.use(morgan('short'))

app.use('/books',bookRouter)





app.get('/',(req,res)=>{
    res.json(books)
})



// connect to mongodb

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log('✅connected to mongodb'))
.catch((err)=>console.log('❌error connecting to mongodb',err))

app.listen(PORT,()=>{
    console.log(`server is runnning on port ${PORT}`)
})