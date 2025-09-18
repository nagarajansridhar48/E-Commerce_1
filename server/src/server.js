require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const {PORT} = process.env || 7010;
const cookieParser = require('cookie-parser');
const connect = require('./config/connection');
const routes = require('./routes/auth_routes');

connect();
app.use(cors({
    origin:'http://localhost:5173',
    methods:['GET','POST','PUT','DELETE'],
    allowedHeaders:[
        'Content-Type',
        'Authorization',
        'Cache-Control',
        'Expires',
        'Pragma'
    ],
    credentials:true
}));

app.use(cookieParser());
app.use(express.json());
app.use('/auth',routes);

app.listen(PORT,()=>console.log(`This Server Running Is ${PORT}`));