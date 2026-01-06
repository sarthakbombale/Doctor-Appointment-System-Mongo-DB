const express= require('express');
require('dotenv').config();
const connectDB =require('./config/db.js');

const app = express();
const port = process.env.PORT || 7000;


app.get('/',(req,res)=>res.send('Hellow wolrd'));
app.listen(port,()=>console.log(`Example app listening on port ${port}`));