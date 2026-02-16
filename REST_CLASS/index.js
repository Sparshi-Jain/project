// const express = require("express");
// const app = express();
// const port = 3000;
// const path = require("path");
// const {v4:uuidv4 }=require("uuid");
// const methodOverride = require("method-override");
// uuidv4();

// app.use(express.urlencoded({extended:true}));

// app.set("view engine","ejs");
// app.set("views",path.join(__dirname,"views"));

// app.use(express.static(path.join(__dirname, "public")));


// let posts =[
//     {id:uuidv4(),username:"adam",comment:"hello world"},
//     {id:uuidv4(),username:"bob",comment:"hi there"},
//     {id:uuidv4(),username:"charlie",comment:"good morning"},

// ];
// app.get("/posts",(req,res)=>{
//     res.render("index.ejs",{posts});
// });
// app.get("/posts/new",(req,res)=>{
//     res.render("new.ejs");
// });
// // app.post("/posts/new",(req,res)=>{
// //     let {username,comment} = req.body;
// //     let newId = uuidv4();
// //     posts.push({username,comment});
// //     // res.send("post request working");
// //     res.redirect("/posts");
// // });
// app.post("/posts/new", (req,res)=>{
//     let {username, comment} = req.body;
//     let newId = uuidv4();
//     posts.push({ id: newId, username, comment }); // ✅ include id
//     res.redirect("/posts");
// });

// // app.get("/posts/:id",(req,res)=>{
// //     let {id}=req.params;
// //     let post = posts.find(p=>p.id===id);
// //     console.log(post);
// //     res.send("request working");
// // });

// //patch request - update route/edit
// app.patch("/posts/:id",(req,res)=>{
//     let {id} = req.params;
//     let newComment = req.body.comment;
//     let post = posts.find(p=>p.id===id);
//     console.log(post);
//     res.send("patch request working");
// })



// app.get("/posts/:id",(req,res)=>{
//     let{id}=req.params;
//     let post = posts.find(p=>p.id===id);
//     res.render("show.ejs",{post});
// })

// //uuvid-predefined for unique id

// //edit route
// app.get("/posts/:id/edit",(req,res)=>{
//     let{id}=req.params;
//     let post = posts.find(p=>p.id===id);
//     res.render("edit.ejs",{post});
// });

// app.listen(port,()=>{
//     console.log(`Server running at http://localhost:${port}/`);
// });


//------final

const express = require("express");
const app = express();
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");

const port = 3000;

// Middleware
app.use(express.urlencoded({ extended: true })); // parse form data
app.use(methodOverride("_method")); // enable PUT/PATCH/DELETE via ?_method=
app.use(express.static(path.join(__dirname, "public")));

// Set EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// In-memory posts array
let posts = [
  { id: uuidv4(), username: "adam", comment: "hello world" },
  { id: uuidv4(), username: "bob", comment: "hi there" },
  { id: uuidv4(), username: "charlie", comment: "good morning" },
];

// ROUTES

// Index - list all posts
app.get("/posts", (req, res) => {
  res.render("index", { posts });
});

// New - form to create a post
app.get("/posts/new", (req, res) => {
  res.render("new");
});

// Create - add a new post
app.post("/posts/new", (req, res) => {
  const { username, comment } = req.body;
  const newPost = { id: uuidv4(), username, comment };
  posts.push(newPost);
  res.redirect("/posts");
});

// Show - single post details
app.get("/posts/:id", (req, res) => {
  const { id } = req.params;
  const post = posts.find(p => p.id === id);
  if (!post) return res.send("Post not found");
  res.render("show", { post });
});

// Edit - form to edit a post
app.get("/posts/:id/edit", (req, res) => {
  const { id } = req.params;
  const post = posts.find(p => p.id === id);
  if (!post) return res.send("Post not found");
  res.render("edit", { post });
});

// Update - handle edit form submission
app.patch("/posts/:id", (req, res) => {
  const { id } = req.params;
  const { comment } = req.body;
  const post = posts.find(p => p.id === id);
  if (post) {
    post.comment = comment;
  }
  res.redirect("/posts");
});

// Delete - remove a post
app.delete("/posts/:id", (req, res) => {
  let { id } = req.params;
  posts = posts.filter((p) => id !== p.id);
  res.redirect("/posts");
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/posts`);
});
