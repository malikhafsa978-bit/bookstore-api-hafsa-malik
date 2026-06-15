const express = require('express');
const router = express.Router();

// GET
router.get('/', (req, res) => {
    res.json([
        {
            title: 'Java Programming',
            author: 'Hafsa Malik'
        }
    ]);
});

// POST
router.post('/', (req, res) => {

    const book = req.body;

    res.status(201).json({
        message: 'Book Added',
        book
    });

});

// PUT
router.put('/:id', (req, res) => {

    res.json({
        message: 'Book Updated',
        id: req.params.id,
        data: req.body
    });

});

// DELETE
router.delete('/:id', (req, res) => {

    res.json({
        message: 'Book Deleted',
        id: req.params.id
    });

});

module.exports = router;