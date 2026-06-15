require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const logger = require('./middleware/logger');
const bookRoutes = require('./routes/books');

const app = express();
app.use(express.json());
app.use(logger);