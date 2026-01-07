const express = require('express');
require('dotenv').config();
const cors = require('cors')
const path = require('path')
const connectDB = require('./config/db.js')
const userRoute = require('./routes/userRoute.js');
const docRoute = require('./routes/doctorRoute.js')

const app = express();
const port = process.env.PORT || 7000;


app.use(express.json())
app.use(cors())

app.use('/api/user', userRoute);


app.get('/', (req, res) => res.send('Hellow wolrd'));

app.use('/api/user', userRoute)
app.use('/api/doc', docRoute)


connectDB().then(() => {
    app.listen(port, () => {
        console.log(`🚀 Server running on port ${port}`)
    })
})
