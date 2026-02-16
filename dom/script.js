// // // console.dir(document.all([8]));
// // // VM679:1 h1

// // // undefined

// // // console.dir(document.all[8].innerText);

// // // VM721:1 Spider Man

// // // undefined

// // // document.all[8].innerText="Peter Parker";

// // // 'Peter Parker'

// // // document.all[8].innerText="Ironman";

// // // 'Ironman'

// // //get element by id
// // document.getElementById(mainImg);
// // document.getElementById("mainImg");

// // <img src=​"./​assets/​spiderman_img.png" id=​"mainImg">​

// // let imgobj = document.getElementById("mainImg");

// // undefined

// // console.log(imgobj);

// // VM1032:1 <img src=​"./​assets/​spiderman_img.png" id=​"mainImg">​
// // undefined

// // console.dir(imgobj);

// // undefined
// // document.getElementById("description");

// // <p id=​"description">​…​</p>​" In 1962, with the success of the Fantastic Four, Marvel Comics editor and head writer Stan Lee was casting for a new superhero idea. He said the idea for Spider-Man arose from a surge in teenage demand for comic books and the desire to create a character with whom teens could identify. As with Fantastic Four, Lee saw Spider-Man as an opportunity to "get out of his system" what he felt was missing in comic books. In his autobiography, Lee cites the non-superhuman pulp magazine crime fighter the Spider as a great influence, and in a multitude of print and video interviews, Lee stated he was further inspired by seeing a spider climb up a wall—adding in his autobiography that he has told that story so often he has become unsure of whether or not this is true. "</p>​

// // console.log(document.getElementById("description"));

// // VM1286:1 <p id=​"description">​…​</p>​

// // undefined

// // console.dir(document.getElementById("description"));

// // VM1299:1 p#description

// // undefined

// // let smallimages = document.getElementsByClassName("oldImg");
// // for (let i = 0; i < smallimages.length; i++) {
// // smallimages[i].src = "assets/spiderman_img.png";
// // console.log(`value of image no ${i} is changed`);
// // //     console.dir(smallimages[i].src);
// // }
// //All image changed to spiderman image


// //GET ELEMENT BY TAG NAME--returns the elements as an HTML collection(if found)
// // document.getElementsByTagName("p");

// // HTMLCollection(2) [p, p#description, description: p#description]0: p1: p#descriptiondescription: p#descriptionlength: 2[[Prototype]]: HTMLCollection

// // document.getElementsByTagName("p")[1];

// // <p id=​"description">​…​</p>​

// // document.getElementsByTagName("p")[1].innerText="abc";

// // 'abc'

// //query selectors
// // console.dir(document.querySelector('h1'));
// // console.dir(document.querySelector("#description"));
// // console.dir(document.querySelector(".oldImg"));

// // console.dir(document.querySelector("div a"));
// // console.dir(document.querySelectorAll("div a"));

// // (return first match if there found multiple match


// //inner text ---wo text deta h jo screen pr dikhai deta h

// //inner html---pura html markup ddeta h

// //text content--wo text deta h jp actual html file ke ander h

// // let para = document.querySelector('p');

// // undefined

// // para

// // <p>​…​</p>​

// // console.dir(para);

// // VM2980:1 p

// // undefined

// // para.inneText ="hi ! I am peter parker";

// // 'hi ! I am peter parker'

// // para.innerText ="hi ! I am peter parker";

// // 'hi ! I am peter parker'

// // para.innerText ="hi ! I am <b> peter parker</b>";

// // 'hi ! I am <b> peter parker</b>'//bold nhi hoga

// // para.innerHTML ="hi ! I am <b> peter parker</b>";//bold hoga

// // 'hi ! I am <b> peter parker</b>'

// //     let heading = document.querySelector('h1');

// // undefined

// // heading.innerText ;

// // 'Spider Man'

// // heading.innerHTML = "<u>Spider Man</u>" ;

// // '<u>Spider Man</u>'

// // heading.innerHTML = `<u>${heading.innerText}</u>`;

// // '<u>Spider Man</u>'

// //MANIPULATING ATTRIBUTES;
// // Obj.getAttribute(attr)//getter
// // Obj.setAttribute(attr,val)//setter

// let img = document.querySelector('img');
// undefined
// img
// <img src=​"./​assets/​spiderman_img.png" id=​"mainImg">​
// img.getAttribute('id');
// 'mainImg'
// img.setAttribute('id','spiderman');
// undefined
// //width changed phle wali hat gyi
// undefined
// img
// <img src=​"./​assets/​spiderman_img.png" id=​"spiderman">​
// img.setAttribute('src',"assets/creation_3.jpeg");
// undefined
//img changed

//manipulating style
// let links = document.querySelectorAll(".box a");
// for(link of links){
//     link.style.color ="purple";
// }


//W.O.C-- // console.dir(document.all[8].innerText = "Peter Parker");

//Selecting Elements:

// getElementById:

//W.O.C--
// console.log(document.getElementById("mainImg"));
// let imgObj = document.getElementById("mainImg");

// console.dir(imgObj);
// imgObj.src;
// imgObj.tagName;
// imgObj.id;

// getElementByClassName:

//W.O.C--
// document.getElementByClassName("oldImg");
// document.getElementByClassName("oldImg")[0];
// document.getElementByClassName("oldImg")[1];

// getElementByTagName:

//W.O.C--
// document.getElementsByTagName("p");
// document.getElementsByTagName("p")[1].innerText = "abc";

//Query Selectors (Used to Select Single Elements)

//W.O.C--
// console.dir(document.querySelector("p"));
// console.dir(document.querySelector("#description"));
// console.dir(document.querySelector(".oldImg"));
// console.dir(document.querySelector("div a));

//console.dir(QuerySelectorAll("div a"));   //(Select All anchor tags in the div)

//Properties and Method:

//W.O.C--
// let para = document.querySelector("p");

// console.dir(para);

// para.innerText; //(shows visible text in a node)
// para.textContent;  //(shows all the text)
// para.innerHTML;  //(shows the full markup)

// para.innerText = "abc";

//Manipulating Attributes:

//W.O.C--
// let img = document.querySelector("img");

// img;

// img.getAttribute("id");
// img.setAttribute("id", "spiderman");

//Manipulating Style:

//W.O.C--
// let heading = document.querySelector("img");

// console.dir(img);

// img.style;

// heading.style;

// heading.style.color = "purple";

// heading.style.backgroundColor = "pink";

// Styling Using classList: //(to add multiple clesses in style)

// let heading = document.querySelector("h1");

// heading.classList.add("green");  //Green Color

// heading.classList.add("underline");  //underline Color

// heading.classList.remove("green");  //Green Color

// heading.classList.toggle("green");

//Navigation:

//Add Elements:---

//W.O.C--
// document.createElement("p");

// let newP = document.createElement("p");

// newP.innerText = "hi, I am a new P";

// console.dir(newP);

//To Append it in a page:
// let body = document.querySelector("body");

// body.appendChild(P);

// -----------------------------------------------------------------
//Qn:

//W.O.C--

// (1)-
// let para1 = document.createElement("p");
// para1.innerText = "Hey I'm red";
// document.querySelector("body").append(para1)
// para1.classList.add("red");

//(2)-
// let h3 = document.createElement("h3");
// h3.innerText = "I'm a blue h3!";
// document.querySelector("body").append(h3);
// h3.classList.add("blue");

//(3)-
// let div = document.createElement("div");
// let h1 = document.createElement("h1");
// let para2 = document.createElement("para2");

// h1.innerText = "I'm in a div";
// para2.innerText = "ME TOO!";

// div.append(h1);
// div.append(para2);
// div.classList("box");

// document.querySelector("body").append(div);

// ----------------------------------------------------------------

//Qn.5-
// let p = document.createElement("p");
// p.innerHTML = "Apna collage <b>Delta<b> Practice";
// document.querySelector("body").append(p);

//Qn.4-
// let h1 = document.createElement("h1");
// h1.innerText = "DOM Practice";
// h1.style.textDecoration = "underline";
// h1.style.color = "purple";
// document.body.appendChild(h1);


//Qn.3-
// let btn = document.createElement("button");
// btn.innerText = "Click Me";
// btn.id = "btn";
// btn.style.backgroundColor = "blue";
// btn.style.color = "white";
// document.body.appendChild(btn);

//Qn.1-
// let btn2 = document.createElement("button");
// btn2.innerText = "Click me";
//  document.querySelector("body").append(btn2);

//Qn.2-


// let input = document.createElement("input");
// input.placeholder = "username";
// document.body.appendChild(input);

//inline events dom
// let btn = document.querySelector("button");
// console.dir(btn);
// btn.onclick = function(){
//     console.log("button was clicked");
// }
// let btns = document.querySelectorAll("button");
// for(btn of btns){
//     btn.onclick =sayhello;
//     btn.onmouseenter = function(){
//         console.log("you entered a button");
//     }

// }
// function sayhello(){
//     alert("hello");
// }
// btn.onclick = sayhello;
// btn.addEventListener("click",function(){
//     console.log("button clicked");
// });
// function sayHello() {
//     console.log("Hello");
// }

// function sayName() {
//     console.log("Sparshi Jain");
// }

// let btns = document.querySelectorAll("button");
// for (let btn of btns) {
//     // btn.addEventListener("click", sayHello);
//     // btn.addEventListener("click", sayName);
//     btn.addEventListener("dblclick", function(){
//         console.log("you double clicked");
//     });
// }


// let btns = document.querySelectorAll("button");
// for (let btn of btns) {
//     btn.addEventListener("dblclick", function(){
//         console.log("you double clicked");
//     });
// }


//q-2 part-9
// let btn2 = document.createElement("button");
// btn2.innerText = "event assignment button";
// document.querySelector("body").append(btn2);
// btn2.addEventListener("click",function(){
//     this.style.backgroundColor="pink";
// });


// q-3
// let input = document.querySelector("input");
// let heading = document.querySelector("h2");

// input.addEventListener("beforeinput", function(e) {
//     if (!/^[A-Za-z ]+$/.test(e.data)) {
//         e.preventDefault(); // block anything except A-Z, a-z, and space
//     }
// });

// input.addEventListener("input", function () {
//     console.log("input event");
//     console.log("final value =", this.value);

//     // Show the name live in the <h2> tag
//     heading.innerText = this.value;
// });

// let input = document.querySelector("#nameInput");
// let heading = document.querySelector("#displayName");

// input.addEventListener("input", function () {
//     // Allow only a-z, A-Z, and space
//     let answer = this.value.replace(/[^a-zA-Z ]/g, "");
//     this.answer = filtered;
//     heading.innerText = answer;
// });

