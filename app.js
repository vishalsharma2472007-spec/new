const express = require('express');
require('dotenv').config()
const app = express();
// const PORT = 3000;
app.get('/',(req,res)=>{
    res.send("Home Page")
})
app.get('/about',(req,res)=>{
    res.send("About Page")
})
app.get("/contact", (req,res)=>{
    res.send("contact page")
})
app.get("/signup",(req,res)=>{
    res.send("signup page")
})

app.listen(process.env.PORT,()=>{
    console.log("Successfully Server Start")
})
