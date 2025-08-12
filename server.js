const express = require('express')
const mongoose = require('mongoose')
const dotenv=require('dotenv')
const logger=require('morgan')
const trackRoutes=require('./routes/trackRoutes')

dotenv.config()
const app = express()

mongoose.connect(process.env.DB_URI)
mongoose.connection.on('connected', ()=>{
    console.log('connect to mongoDB')
})
// app.use
app.use(express.json())
app.use(logger('dev'))
app.use('/tracks', trackRoutes)


app.listen(3000,()=>{
    console.log('app is listening')
})