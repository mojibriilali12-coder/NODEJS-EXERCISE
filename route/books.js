const express=require('express')

const {getAllBooks, getBookInfo, createBook, updatedBook, deletedBook}=require('../controller/books')

const router = express.Router()

router.get('/',getAllBooks);

router.get('/:id',getBookInfo)

router.post('/create',createBook)
router.put('/update/:id',updatedBook)
router.delete('/delete/:id',deletedBook)

module.exports=router