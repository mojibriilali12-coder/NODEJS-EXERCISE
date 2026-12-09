const express = require('express');

const app= express();





let books=[
    {id:1,title:"Atomic Habits",Author:"james"},
    {id:1,title:"Atomic Habits",Author:"james"},
]

app.use(express.json())

app.get('/',(req,res)=>{
    res.json(books)
})

app.post('/books',(req,res)=>{
   const bookData=req.body;

   const newBook={
    id: books.length+1,
    title: bookData.title,
    Author: bookData.Author
   }

   books.push(newBook)
   
   res.status(201).json(newBook)
})

app.get('/books/:id',(req,res)=>{

    const book=books.find(u=>u.id ==req.params.id)

    if(!book) return res.status(404).send('book not found')
    res.json(book)
})

app.put('/books/:id',(req,res)=>{

    const book=books.find(u=>u.id ==req.params.id)

    if(!book) return res.status(404).send('book not found')
    res.json(book)

    book.title=req.body.title
    book.Author=req.body.Author

    res.json(book)
})


app.delete('/books/:id',(req,res)=>{

   books= books.filter(u=>u.id !=req.params.id)
res.send(`book ${req.params.id} deleted`)
})




app.listen(3000,()=>{
    console.log('server is runnning on port 3000')
})