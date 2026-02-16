const express = require("express");
// const app = express();

// let port = 5000;

// middleware for every request
// app.use((req, res) => {
//     console.log("request received");
//     res.send("Hello! Your request was received.");
// });const express = require("express");
const app = express();

let port = 4000;

// app.get("/", (req,res) => {
//     res.send("you contacted root path");
// });
// app.get("/apple", (req,res) => {
//     res.send("you contacted apple path");
// });
// app.get("/orange", (req,res) => {
//     res.send("you contacted orange path");
// });

// // Catch-all route (fix for Express v5)
// app.post("/", (req, res) => {
//     res.send("you sent a post request");
// });

// app.listen(port, () => {
//     console.log(`app is listening on port ${port}`);
// });
app.listen(port,()=>{
    console.log(`app is listening on port ${port}`);
});
// app.get("/:username/:id",(req,res)=>{
//     let {username,id}=req.params;
//     res.send(`welcome to the page of @${username}`);

// });
app.get("/:username/:id",(req,res)=>{
    let {username,id}=req.params;
    let htmlSTR = `<h1>Welcome to the page of @ ${username}</h1>`;
    res.send(htmlSTR);
});

    app.get("/search",(req,res)=>{
        let {q} = req.query;
        if(!q){
            res.send(`<h1>nothing searched</h1>`);
        }
        res.send(`Search results for query:${q}`);
    });



//listen,pass route ,result --uses of JS
