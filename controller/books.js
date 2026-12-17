 const Book=require('../models/books')
 
 exports.getAllBooks= async(req,res)=>{

   const books=await Book.find()


    res.json(books)
 }

 exports.getBookInfo=(req,res)=>{

    const book =books.find(u=> u.id == req.params.id)

    if(!book)return res.status(404).send('book not found')

        res.json(book)

 }

 exports.createBook=async(req,res)=>{
console.log("req.body",req.body)

    const book=new Book(req.body)

    const saved=await book.save()
    res.status(201).json(saved)
 }


 exports.updatedBook= async (req,res)=>{
     
   const {id} = req.params;

   try{
  const updatedBook= await Book.findByIdAndUpdate(id,req.body,{new:true})
   
     if(!updatedBook) {
      return res.status(404).send('book not found')

      res.json(updatedBook)
     }
   
   }catch(err){
      res.status(500).send('server error')

   }
 }

 exports.deletedBook=async(req,res)=>{
   const {id} = req.params;
   
   try{
  const deletedBook = await Book.findByIdAndDelete(id)

  if(!deletedBook){
   return res.status(404).send('book not found')
  }



  res.json(`user with id ${id} deleted successfully`) 

   }catch(err){
      res.status(500).send('server error')
   }

 }

 exports.getBookInfo= async(req,res)=>{

   const book= await Book.findById(req.params.id)
   if(!book) return res.status(404).send('book not found')
      res.json(book)
 }