// let btn = document.querySelector("button");
// let p = document.querySelector("p");
// let h1 = document.querySelector("h1");
// let h3 = document.querySelector("h3");

// btn.addEventListener("click",function(){
//     let h3 = document.querySelector("h3");
//     let randomColor = getrandomColor();
//     h3.innerText= randomColor;

//     let div = document.querySelector("div");
//     div.style.backgroundColor = randomColor;

//     console.log("color updated");

// });
// function getrandomColor(){
//     let red =Math.floor(Math.random()*255);
//     let green =Math.floor(Math.random()*255);
//     let blue =Math.floor(Math.random()*255);

//     let Color = `rgb(${red},${green},${blue})`;
//     return Color;+

// }

// let p = document.querySelector("p");

// p.addEventListener("click",function(){
//     console.log("para was clicked");
// });

// let box = document.querySelector(".box");
// box.addEventListener("mouseenter",function(){
//     console.log("mouse inside box");
// });
// box.addEventListener("dblclick",function(){
//     console.log("mouse outside box");

// });

// function changecolor(){
//     console.dir(this.innerText);
//     this.style.backgroundColor = "pink";//this means object
// }
// }
// btn.addEventListener("click",function(){
//     console.dir(this.innerText);
//     this.style.backgroundColor = "pink";//this means object
// });
// p.addEventListener("click",function(){
//     console.dir(this.innerText);
//     this.style.backgroundColor = "pink";//this means object
// });
// h1.addEventListener("click",function(){
//     console.dir(this.innerText);
//     this.style.backgroundColor = "pink";//this means object
// });
// h3.addEventListener("click",function(){
//     console.dir(this.innerText);
//     this.style.backgroundColor = "pink";//this means object
// });
// btn.addEventListener("click",changecolor);
// p.addEventListener("click",changecolor);
// h1.addEventListener("click",changecolor);
// h3.addEventListener("click",changecolor);

//KEYBOARD EVENTS
// let btn = document.querySelector("button");
// btn.addEventListener("click",function(event){
//     console.log(event);
//     console.log("button clicked")

// });

// let inp = document.querySelector("input");
// inp.addEventListener("keydown",function(event){
//     console.log("key =",event.key);
//     console.log("code" ,event.code);
//     console.log("key was pressed");
// });//code & key ka hyan rkhna h

// let inp = document.querySelector("input");
// inp.addEventListener("keyup",function(){
//     console.log("key was released");
// });

// key = a
// code KeyA
// key was pressed
//  key = .
// code Period
//  key was pressed
//  key = /
//  code Slash
//  key was pressed
//  key = ;
//  code Semicolon
//  key was pressed
//  key = '
//  code Quote
//  key was pressed
//  key = Enter
// code Enter
//  key was pressed
//  key =  
//  code Space
//  key was pressed
// let inp = document.querySelector("input");

// inp.addEventListener("keydown",function (event){
//     console.log("code = ",event.code);//Arrow up,arrowdown,arrowleft,arrowright
// if(event.code == "ArrowUp"){
//     console.log("character moves forward");
// }
// else if (event.code == "ArrowDown"){
//     console.log("character moves backward");
// }
// else if (event.code == "ArrowLeft"){
//     console.log("character moves left");
// }
// else if (event.code == "ArrowRight"){
//     console.log("character moves right");
// }
// });
// it can be u for up d for down l for left and r for right

//FORM EVENTS
// let form = document.querySelector("form");
// event.preventDefault();//to prevent the action described in form
// form.addEventListener("submit",function(event){
//     alert('form submitted');
// });

//EXTRACTING FORM DATA
// let form = document.querySelector("form");
// form.addEventListener("submit",function(event){
// event.preventDefault();//to prevent the action described in form

//     let inp = document.querySelector("input");
//     console.dir(inp);
//     console.log(inp.value);


// });
// let form = document.querySelector("form");

// form.addEventListener("submit", function(event) {
//     event.preventDefault();

//     // let user = document.querySelector("#user");
//     // let pass = document.querySelector("#pass");
//     // console.log(user.value);
//     // console.log(pass.value);
//     // alert(`hi ${user.value},your password is set to ${pass.value}`);

//     //or
//     console.dir(form);
//     let user = this.elements[0];
//     let pass = this.elements[1];

//     console.log(user.value);
//     console.log(pass.value);

//     alert(`hi ${user.value},your password is set to ${pass.value}`);
// });

//MORE EVENTS
// let form = document.querySelector("form");

// form.addEventListener("submit", function(event) {
// event.preventDefault();
// });
// let user = document.querySelector("#user");
// user.addEventListener("change",function(){

//     console.log("changed event");
//     console.log("final value =",this.value);
// });
// user.addEventListener("input",function(){

//     console.log("input event");
//     console.log("final value =",this.value);
// });

// let inp = document.querySelector("#text");
// let p =document.querySelector("p");

// inp.addEventListener("input",function(){
//     console.log(inp.value);
//     p.innerText = inp.value;

// });

