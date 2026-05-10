let boxes=document.querySelectorAll(".box");//for buttons
let reset_btn=document.querySelector("#reset-btn");//for reset button
let newGameBtn=document.querySelector("#new-btn");//for new game button
let msgcontainer=document.querySelector(".msg_container");//for message container
let msgwinner = document.querySelector("#msg_winner");//for winner message

let turn0=true;

const winpatterns=[//WINNING PATTERNS
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,4,8],
    [0,4,8],
    [2,4,6],
];

const resetGame = () => { //FUCTION TO RESET GAME
turn0 = true;
enableboxes();
msgcontainer.classList.add("hide");
}

boxes.forEach((box)=>{//ACCESSING EACH BOX AND ADDNG CLICK EVENT LISTENER
    box.addEventListener("click",()=>{
     
        if(turn0){
            box.innerText="O";
            turn0=false;
        }else{
            box.innerText="X";
            turn0=true;
        }
        box.disabled=true;
        checkWinner();//CHECKING WINNER AFTER EVERT CLICK
    });
})

const disableboxes = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
}

const enableboxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText="";
    }
}


const showWinner = (Winner) => {//FUCTION TO SHOW WINNER
    msgwinner.innerText =`Winner is ${Winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();
}

const checkWinner=()=>{
    for(let pattern of winpatterns){
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;
        
        if(pos1val!="" && pos2val!="" && pos3val!=""){
            if(pos1val === pos2val && pos2val ==  pos3val){
            
                showWinner(pos1val);
            }
        }
    }
}
newGameBtn.addEventListener("click",resetGame);
reset_btn.addEventListener("click",resetGame);