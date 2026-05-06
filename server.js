const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();

mongoose.connect('mongodb://localhost:27017/studentDB')
.then(() =>console.log("MongoDB Connected"))
.catch(err => console.log(err));

const studentRoutes = require('./routes/students');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

app.use(cors());
app.use(express.json());
app.use(logger);

app.use('/api/students', studentRoutes);

app.get('/', (req, res) => {
    res.send("Welcome to express");
});

app.use((req,res)=> {
    res.status(404).json({
        message: "Route not found"
    });
});

app.use(errorHandler)

const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log(`Server running on port ${port}`)
});