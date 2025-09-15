const express = require('express')
const colors = require('colors')
const connectDB = require('./config/db_config')
const errorHandler = require('./middleware/errorHandler')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 5000

// Data base connected
connectDB();

// Body Parse
app.use(express.json());
app.use(express.urlencoded());

app.get("/", (req, res) => {
    res.send("Event Registration API is running....");
  })

// Events Routes
app.use('/events', require('./routes/eventsRoutes'));

app.use(errorHandler)

app.listen(PORT, () => {
    console.log(`SERVER RUNNING ON PORT ${PORT}`.bgBlue)
})