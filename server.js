const express = require('express');
require('dotenv').config();
const cors = require('cors')
const path = require('path')
const connectDB = require('./config/db.js')
const userRoute = require('./routes/userRoute.js');
const docRoute = require('./routes/doctorRoute.js')
const appointmentRoute = require('./routes/appointmentRoute')

const app = express();
const port = process.env.PORT || 7000;


app.use(express.json())
app.use(cors())

app.use('/api/user', userRoute)
app.use('/api/doctor', docRoute)
app.use('/api/appointment', appointmentRoute)



app.get('/', (req, res) => res.send('Hellow wolrd'));


connectDB().then(() => {
    app.listen(port, () => {
        console.log(`🚀 Server running on port ${port}`)
    })
})
