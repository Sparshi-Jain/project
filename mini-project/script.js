// let div = document.querySelector("div");
// let ul = document.querySelector("ul");
// let lis = document.querySelector("li");

// div.addEventListener("click",function(){
//     console.log("div was clicked");
// });

// ul.addEventListener("click",function(){
//     event.stopPropagation();//used to stop event bubbling means jo baar baar print ho rha h vo
//     console.log("ul was clicked");
// });

// for(li of lis){
//     li.addEventListener("click",function(){
//         event.stopPropagation();
//         console.log("li was clicked");
//     });
// }


//activity ---->
let inp = document.querySelector("input"); 
let button = document.querySelector("button");
let ul = document.querySelector("ul");

button.addEventListener("click",function(){
    let item = document.createElement("li");
    item.innerText = inp.value;//li created


    let delBtn = document.createElement("button");
    delBtn.innerText = "delete";
    delBtn.classList.add("delete");

    item.appendChild(delBtn);
    ul.appendChild(item);
    inp.value = "";
});

ul.addEventListener("click", function(event) {
    if (event.target.nodeName == "BUTTON") {//event.target btata h ki konsa buton click hua
        let liitems = event.target.parentElement;
        liitems.remove();
        console.log("deleted");
    }
});