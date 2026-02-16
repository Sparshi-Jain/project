// //call stack - follows lifo
// function hello(){
//     console.log("inside hello function");
//     console.log("hello");
// }
// function demo(){
//     console.log("call hello function");
//     hello();
// }
// console.log("calling demo function");
// demo();
// console.log("done,bye!");
// stack demo{lowest}-->hello-->removed hello--->removed demo




// //visualizing the call stack
// function one(){
//     return 1;
// }
// function two(){
//     return one() + one();//3+4
// }

// function three(){
//     let ans = two() + one ();//2+5
//     console.log(ans);//1
// }
// three();


//Breakpoints

//js is single threaded


// let a=25;
// console.log(a);//1
// let b= 10;
// console.log(b);//2
// console.log(a+b);//3



//sychronous nature


// setTimeout(()=>{//this is done by browser not js
//     console.log("apna college");},2000);
// setTimeout(()=>{//this is done by browser not js
//     console.log("hello world");},2000);
//     console.log("hello");

//callbackhell


// h1= document.querySelector("h1");

// function changeColor(color,delay,nextColor){
//     setTimeout(() => {
//         h1.style.color = color;
//         nextColor();
//     }, delay);
// }
// changeColor("red",1000 ,()=>{
//     changeColor("brown",1000,()=>{
//         changeColor("green",1000,()=>{
//             changeColor("blue",1000);
//         });
//     });
// });


//callback nesting --> callback hell
// isse bachne ke liye promise &async await use hota h



// changeColor("red",1000);//not a good way
// changeColor("pink",2000);
// changeColor("green",3000);



// function saveToDB(data, success, failure) {
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     if (internetSpeed > 4) {
//         success();
//     } else {
//         failure();
//     }
// }



// saveToDB("apna college",
//     () => {
//         console.log("Success 1: Data 'apna college' saved.");

//         saveToDB("hello world",
//             () => {
//                 console.log("Success 2: Data 'hello world' saved.");
//             },
//             () => {
//                 console.log("Failure 2: Weak connection. 'hello world' not saved.");
//             }
//         );
//     },
//     () => {
//         console.log("Failure 1: Weak connection. 'apna college' not saved.");
//     }
// );



// function saveToDB(data){
//     let internetSpeed = Math.floor(Math.random()*10+1);
//     return new Promise((resolve,reject)=>{
//         let internetSpeed = Math.floor(Math.random()*10)+1;
//         if(internetSpeed > 4){
//             resolve("success :data was saved");
//         }
//         else{
//             reject("failed:weak connection");
//         }
//     });
// }


//promises -promises object represents the eventual completion or failure of an asynchronous operation and its resulting value
// fulfill - .then 
// reject--.catch(error catch krta h)



// let request = saveToDB("apna college");//req=promise object
// request
// .then(() =>{
//     console.log("promise was resolved");
//     console.log(request);

// })
// .catch(()=>{
//     console.log("promise was rejected");
//     console.log(request);
// })


// function saveToDB(data){
//     let internetSpeed = Math.floor(Math.random()*10+1);
//     return new Promise((resolve,reject)=>{
//         let internetSpeed = Math.floor(Math.random()*10)+1;
//         if(internetSpeed > 4){
//             resolve("success :data was saved");
//         }
//         else{
//             reject("failed:weak connection");
//         }
//     });
// }
// saveToDB("apna college").then(() =>{
//     console.log("promise was resolved");
 
// }).catch(()=>{
//     console.log("promise was rejected");
    
// })



//promise chaining---

// function saveToDB(data){
//     let internetSpeed = Math.floor(Math.random()*10+1);
//     return new Promise((resolve,reject)=>{
//         let internetSpeed = Math.floor(Math.random()*10)+1;
//         if(internetSpeed > 4){
//             resolve("success :data was saved");
//         }
//         else{
//             reject("failed:weak connection");
//         }
//     });
// }
// saveToDB("apna college")
// .then (()=>{
//     console.log("promise 1 resolved");
//     return saveToDB("hello world");//reult pe dubara aage wala then chlega
// })
// .then(()=>{
//     console.log("promise2 was resolved");
// })
// .catch(()=>{
//     console.log("some promise rejected");
// });



// //promises are rejected and resolved with some data(valid results or errors)


// saveToDB("apna college")
// .then ((result)=>{
//     console.log("result :", result);
//     console.log("promise 1 resolved");
//     return saveToDB("hello world");//reult pe dubara aage wala then chlega
// })
// .then((result)=>{
//     console.log("result :", result);
//     console.log("promise2 was resolved");
// })
// .catch((error)=>{
//     console.log("error: ",result);
//     console.log("some promise rejected");
// });



//Applying promises to callback hell

h1= document.querySelector("h1");

function changeColor(color,delay){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            h1.style.color = color;
            resolve("color changed");
        }, delay);
    });
}
//ye console m likhna h
// let requestPromise = changeColor("red",1000);
// console.log(requestPromise);

changeColor("red",1000)
.then(()=>
{
    console.log("red colour was completed");
    return changeColor("orange",1000);
})
.then(()=>{
    console.log("orange colour was completed");
    return changeColor("violet",1000);
})
.then(()=>{
    console.log("violet colour was completed");
    return changeColor("green",1000);
})
.then(()=>{
    console.log("blue was completed");
})


