const express = require("express");
const app = express();
const port = 8080;

app.use(express.static("public"));
// Setup EJS
app.set("view engine", "ejs");
app.set("views", __dirname + "/views");

// Root route
app.get("/", (req, res) => {
  res.render("home"); // Renders views/home.ejs
});

app.get("/hello",(req,res)=>{
    res.render("hello");
});
app.get("/rolldice",(req,res)=>{
    let diceVal = Math.floor(Math.random()*6)+1;
    res.render("rolldice.ejs",{num :diceVal});
});

// app.get("/ig/:username",(req,res)=>{
//   let { username } = req.params;
//   // const instaData= require("./data.json");
//   // const data = instaData[username];
//   console.log(data);
//   const followers = ["adam","bob","steve"];
//   let {username} = req.params;
//   res.render("instagram.ejs",{username,followers});
//   // res.render("instagram.ejs",{data});
// });
app.get("/ig/:username", (req, res) => {
  const { username } = req.params;
  const instaData = require("./data.json");
  const data = instaData[username.toLowerCase()]; // lowercase to match JSON keys

  if (data) {
    res.render("instagram.ejs", { data, posts: data.posts });
  } else {
    res.send("User not found");
  }
});



app.listen(port, () => {
  console.log(`App is listening on port ${port}`);
});
