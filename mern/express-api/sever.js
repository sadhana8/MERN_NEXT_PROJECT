const express=require('express')
require('dotenv').config()

const testRoute=require('./routes/testRoute')


const app=express()
//get,post,put,patch,delete

app.get('/test',(req,res)=>{
    res.send('This is a api server')
})     //route and function

//routes
app.use('/api',testRoute)

port=process.env.PORT || 8000

//listen to the port
app.listen(port,()=>{              //anonymous function that means those function which have no name 
   console.log(`Server started on port ${port}`)
})


