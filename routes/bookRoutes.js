// Tasks 2, 3 and 4: write your code here
const express = require('express');
const books = require('../data/books.js');
const router = express.Router();

router.get('/', (req, res)=>{
    const author = req.query.author;

    if (author) {
        const filteredBooks = books.filter(p =>
            p.author.toLowerCase().includes(author.toLowerCase())
        );

        return res.json(filteredBooks);
    }

    res.json(books);
});

router.get('/:id', (req, res) =>{
    const id = req.params.id;

    const book = books.find(p => p.id === Number(id));

    if(!book){
        return res.status(404).json({
            message : "Book Not Found!!"
        });
    }

    res.json(book);
});

module.exports = router;