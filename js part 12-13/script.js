// async function greet(){ //async by default returns promises
//     throw "404 page not found ";
//     return "hello world!";
// }
// console.log(greet());
// greet()
// .then((result)=>{
//     console.log("promise was resolved");
//     console.log("result was:",result);
// })
// .catch((err)=>{
//     console.log("promise was rejected with error:",err)
// });
// let hello = async () =>{
//     return 5;
// };//returns a promise
// hello();


// function getnum(){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             let num =Math.floor(Math.random()*10)+1;
//             console.log(num);
//             resolve();
//         }, 1000);
//     });
// }
// async function demo(){
//    await getnum();
//    await getnum();
//    await getnum();
//    await getnum();
//     getnum();
    

// }
// demo();

// h1= document.querySelector("h1");

// function changeColor(color,delay){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             let num = Math.floor(Math.random()*5)+1;
//             if(num>3){
//                 reject("promise rejected");
//             }
//             h1.style.color = color;
//             console.log(`color changed to ${color}`);
//             resolve("color changed");
//         }, delay);
//     });
// }
// async function demo(){
//     try{
//     await changeColor("red",1000);
//     await changeColor("orange",1000);
//     await changeColor("blue",1000);
//     await changeColor("green",1000);
//     await changeColor("black",1000);
//     await changeColor("brown",1000);
//     }
//     //handling errors with await
//     catch(err){
//         console.log("err caught");
//         console.log(err);
//     }
//     let a=5;
//     console.log(a);
//     console.log("new number :",a+3);
// }
// demo();
// changeColor("red",1000)
// .then(()=>
// {
//     console.log("red colour was completed");
//     return changeColor("orange",1000);
// })
// .then(()=>{
//     console.log("orange colour was completed");
//     return changeColor("violet",1000);
// })
// .then(()=>{
//     console.log("violet colour was completed");
//     return changeColor("green",1000);
// })
// .then(()=>{
//     console.log("blue was completed");
// })


//API-Application programming interface
// two software interract with each other with the help of api
//format is json
// JSON-javascript object notation
//json data is in string format
// json validator to check json code is valid or not
//JSON.parse(data) -- method to parse a string data into a JS object
//json.stringify(json)--method to parse a js object data into json


// let jsonRes = '{"fact": "Approximately 1/3 of cat owners think their pets are able to read their minds.","length":78}';
// // console.log(jsonRes);

// let validRes = JSON.parse(jsonRes);
// console.log(validRes);

// let student = {
//     name:"sparshi",
//     marks:95,
// };

// JSON.stringify(student);

//Testing API requests--Hoppscoth Postman
//website pe jake url m dalna h then json format m aa jaega

//AJAX - Asynchronous JavaScript and XML
// js --->request---->API--->json format--->js

//HTTP Verbs - get , post , delete

//Status Codes --
//200 - OK,//404-Not found //Bad Request//500-Intenal Server Error

//add informations in URLs
// Query Strings
// q=mango-additional information


//http headers-
//our first request using fetch(url)

// let url = "https://catfact.ninja/fact";

// fetch(url)
// .then((response)=>{
//     console.log(response);
//     return response.json();
// })
// .then((data)=>{
//     console.log("data 1=",data.fact);
//     return fetch(url);
// })
// .then((response)=>{
//     console.log(response);
//     return response.json();
// })
// .then((data2)=>{
//     console.log("data2 =",data2.fact);
    
// })
// .catch((err)=>{
//     console.log("ERROR- ",err);
// });

//facts with asyncawait
// let url = "https://catfact.ninja/fact";
// async function getfacts() {
//     try{
//     let res = await fetch(url);
//     let data = await res.json();
//     console.log(data.fact);
//     // getfacts(); in console
//     let res2 = await fetch(url);
//     let data2 = await res.json();
//     console.log(data2.fact);
//     } catch(e){
//         console.log("error-",e);

//     }
// }

//AXIOS- library to make HTTP requests
// let btn = document.querySelector("button");
// btn.addEventListener("click",async()=>{
//     let facts = await getFacts();
//     console.log(facts);
//     let p = document.querySelector("#result");
//     p.innerText = facts;
// })
// let url = "https://catfact.ninja/fact";
// async function getFacts(){
//     try{
//         let res = await axios.get(url);
//         return res.data.fact;
//     }catch(e){
//         console.log("ERROR -",e);
//         return "No Fact found";
//     }
// }

// let btn = document.querySelector("button");
// let url2 ="https://dog.ceo/api/breeds/image/random";
// btn.addEventListener("click",async()=>{
//     let link = await getImage();
//     let img = document.querySelector("#result");
//     img.setAttribute("src",link);
//     console.log(link);
// });
// async function getImage(){
//     try{
//         let res = await axios.get(url2);
//         return res.data.message;
//     }catch(e){
//         console.log("ERROR -",e);
//         return "/";
//     }
// }
//AXIOS sending headers
// const url = "https://icanhazdadjoke.com/";
// async function getjokes(){
//     try{
// const config = { headers : { Accept : "application/json" } };
// let res = await axios.get(url,config);
// console.log(res.data);
//     }
//     catch(err){
//         console.log(err);
//     }
// }

//updating axios query strings
// let url = "http://universities.hipolabs.com/search?name=";
// let btn = document.querySelector("button");
// btn.addEventListener("click",async()=>{
//     let country = document.querySelector("input").value;
//     console.log(country);
// let colleges = await getColleges(country);
// console.log(colleges);
// show(colleges);
// });
let url = "http://universities.hipolabs.com/search?name=";
let btn = document.querySelector("button");
btn.addEventListener("click",async()=>{
    let country = document.querySelector("input").value;
    console.log(country);

let colleges = await getColleges(country);
console.log(colleges);

show(colleges);
});
function show (colleges)
{
    let list = document.querySelector("#list");
    list.innerText ="";
    for(college of colleges){
        console.log(college.name);

        let li = document.createElement("li");
        li.innerText = college.name;
        list.appendChild(li);
    }
}
async function getColleges(country){
    try{
        let res = await axios.get(url + country);
    return res.data;
    }catch(e){
        console.log("error: ",e);
        return[];
    }
}