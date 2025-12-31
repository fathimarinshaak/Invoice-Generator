require('dotenv').config()
const express = require('express')
const app = express()

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static('public'))

app.set('view engine','ejs')
app.set('views','views')

const connectDB = require('./config/db')
const invoice = require('./routers/invoice')

app.use('/invoice',invoice)


app.use((req,res,next)=>{
    return res.send('page not found')
})

app.listen(process.env.PORT,()=>{
    connectDB()
    console.log('app started!!')
})