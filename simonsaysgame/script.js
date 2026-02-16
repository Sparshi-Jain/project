//steps
// any key pressed ----> game Start
// btn flash -- level1
// game sequence[], usersequence[]
// btn pressed-->event listener --check-- >sequence of game and user is same or Not
// sequence different--->game over
let gameSeq=[];
let userSeq=[];

let btns = ["yellow","red","purple","green"];

let started = false;
let level = 0 ;

let h2 = document.querySelector("h2");


document.addEventListener("keypress",function () {
    if(started == false){
        started = true;
        levelUp();
    }
});

function btnFlash(btn){
btn.classList.add("flash");
setTimeout(function(){
    btn.classList.remove("flash");
},250);
}

function userFlash(btn){
btn.classList.add("userflash");
setTimeout(function(){
    btn.classList.remove("userflash");
},250);
}

function levelUp(){
    userSeq = [];
    level ++;
    h2.innerText = `level ${level}`;
    let randIdx = Math.floor(Math.random()*4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    // console.log(randIdx);
    // console.log(randBtn);
    // console.log(randColor);

    gameSeq.push(randColor);
    console.log(gameSeq);
    btnFlash(randBtn);
}


function checkAns(idx){
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length)
        setTimeout(levelUp,1000);
    }
    else{
        h2.innerHTML = `Game over !Your score was :<b>${level}</b><br>  Press any key to restart`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        },150);
        highscore();
        reset();
    }

}

function btnPress(){
    // console.log(this);
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length -1);


}
let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}
function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level =0;
}

function highscore(){
    let maxScore = 0;
    if(level>maxScore){
        maxScore = level;
    }
    h2.innerHTML+=`<br>your high Score : ${maxScore}`;
}