const express = require('express');
const router = express.Router();

const Book = require('../models/Book');
router.get('/', async (req, res) => {

    try {

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;

        const filter = {};

        if (req.query.author) {
            filter.author = req.query.author;
        }

        if (req.query.genre) {
            filter.genre = req.query.genre;
        }

        const books = await Book.find(filter)
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json(books);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});
router.get('/:id', async (req, res) => {
    try {

        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json(book);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });
    }
});
router.post('/', async (req, res) => {
    try {

        const { title, author, price } = req.body;

        if (!title || !author || !price) {
            return res.status(400).json({
                message: 'Title, author and price are required'
            });
        }

        const book = new Book(req.body);

        const savedBook = await book.save();

        res.status(201).json(savedBook);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });
    }
});

router.put('/:id', async (req, res) => {
    try {

        const { title, author, price } = req.body;

        if (!title || !author || !price) {
            return res.status(400).json({
                message: 'Title, author and price are required'
            });
        }

        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json(book);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });
    }
});
router.delete('/:id', async (req, res) => {
    try {

        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json({
            message: 'Book deleted successfully'
        });

    } catch (error) {
        

        res.status(400).json({
            message: error.message
        });
    }
});
module.exports = router;

const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json([
        {
            title: 'Java Programming',
            author: 'Hafsa Malik'
        }
    ]);
});

module.exports = router;
