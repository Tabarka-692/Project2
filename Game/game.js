let userScore =0;
let compScore =0;

const choices = document.querySelectorAll(".choice");
const msg =document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");



const genCompChoices = () => {
    const options =["Rock" ,"Paper" ,"Scissor"];
    const radIdx =Math.floor (Math.random() *3);
    return options[radIdx];
}
const drawGame  = () =>{
    
    msg.innerText =" Draw Game , Play again"
    msg.style.backgroundColor ="#081b31;";
}

const showWinner =(userWin, userChoice,compChoices) => {
if (userWin) {
   userScore++;
   userScorePara .innerText =userScore;
    msg.innerText=`you win ! Your ${userChoice} beats ${compChoices}`;
    msg.style.backgroundColor ="Green";
} else {
    compScore++;
   compScorePara .innerText =compScore;
     msg.innerText=`you lose ! ${compChoices} beats ${userChoice}`;
     msg.style.backgroundColor ="Red";
}
}

const playGame =(userChoice) => {
    //Generate computer choice
    const compChoices =genCompChoices();
if(userChoice === compChoices){
drawGame();
}
else{
let userWin =true;
if(userChoice ==="Rock"){
    //scissors ,paper
    userWin =compChoices ==="Paper" ?false :true;
} else if (userChoice=== "Paper"){
    userWin = compChoices ==="Scissor" ? true : false;
}
else {
    userWin =compChoices ==="Rock" ? false :true;
}
showWinner (userWin ,userChoice,compChoices);
}
};

choices.forEach ((choice ) => {
 choice.addEventListener("click" ,() =>{
    const userChoice =choice.getAttribute("id");
playGame(userChoice);
 });
});