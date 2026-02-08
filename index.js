require('dotenv').config()
const express = require('express')
const app = express()
//const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/login',(req,res)=>{
  res.send("Login Page")
})
app.get('/home',(req,res)=>{
    res.send('<h1>Welcome to the Adarsh world </h1>')
})

// some time in every system having not free the same port for the application 
// so we can change the port number to run the application without any error
//so due to this we used the dotenv package to managed the port number in 
// the .env file and we can access it using process.env.PORT


//
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})
