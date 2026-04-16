const express = require('express');
const noteRoutes = require('./routes/noteRoutes');
const userRoutes = require("./routes/userRoutes");
const connectDB = require('./config/db');
require('dotenv').config(); 
const cors = require('cors');

const app= express();


app.use(cors());
app.use(express.json());
app.use('/api/notes', noteRoutes);

app.use('/api/users', userRoutes);

connectDB();

app.get('/',(req,res)=>{
    res.send("Hello World");
})
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})