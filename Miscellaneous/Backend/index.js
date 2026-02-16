const express = require("express");
const app = express();
const port = 8080;
//jb bhi post use krte h tb likhte h
app.use(express.urlencoded({extended:true}));//middleware

//for json data 
// app.use(express.json());
app.get("/register",(req,res)=>{
    let {user,password} =req.query;
    res.send(`standard GET response.welcome ${user}`);
});
// app.post("/register",(req,res)=>{
//     res.send("standard POST response");
// });

app.post("/register",(req,res)=>{
    let{user,password}=req.body;
    res.send(`standard GET response.welcome ${user}`);
})
app.listen(port,()=>{
    console.log(`App is listening on port ${port}`);
});