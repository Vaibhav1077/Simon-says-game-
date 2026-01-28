

let highScore = 0;

let userSeq=[];
let gameSeq=[];
let btns =["red", "purple", "green", "yellow"];
  
let started = false;
let level = 0;


let h2 =document.querySelector("h2");
document.addEventListener("keypress", function() {
    if(started === false){
        console.log("game started");
        started = true;
        levelup();
    }
}
);
 
function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(() => { 
        btn.classList.remove("flash");   
    }, 300);   
} 


function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(() => { 
        btn.classList.remove("userflash");   
    }, 300);   
} 

function levelup(){
    userSeq= [];

    level++;
     h2.innerText="level " + level;

     let randomInd= Math.floor(Math.random()* 4);
     let randCol = btns[randomInd];
     let randBtn = document.querySelector(`.${randCol}`);
     gameSeq.push(randCol);
     



console.log(gameSeq);

gameflash(randBtn);
}



function checkAns(idx){ 
    //console.log("curr level", level);

    if(userSeq[idx]=== gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelup,1000); 
        }
        //console.log("same value")
    } else{
        if(level>highScore){
    highScore = level;
}
        h2.innerHTML = `
Game Over! <br>
Your Score: <b>${level}</b><br>
High Score: <b>${highScore}</b><br>
Press any key to start
`;

 document.body.classList.add("wrong");

setTimeout(function(){
    document.body.classList.remove("wrong");
}, 300);

        reset();
    }
}



function buttonPress(){
    console.log(this);
    let btn= this;
    userflash(btn);
   let userColor = btn.getAttribute("id");
   userSeq.push(userColor);
    console.log(userColor);

    checkAns(userSeq.length-1);

}

let Allbtns = document.querySelectorAll(".btn")
    for ( let btn of Allbtns){
        btn.addEventListener("click",buttonPress);
    }
function reset(){
    started =false;
    gameSeq =[];
    userSeq=[];
    level=0;

}
    
function highscore(){

}