require('dotenv').config();

const express = require('express');
const app = express();

app.use(express.json());

const bookRoutes = require('./routes/books');

app.use('/api/books', bookRoutes);

app.get('/', (req, res) => {
    res.send('Bookstore API Running');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});