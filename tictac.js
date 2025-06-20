let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector(".reset-btn");
let newGameBtn=document.querySelector(".new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector(".msg");

let turn0=true;

const winPattern=[[0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,8]];

const resetGame=()=>{
turn0=true;
enbleBoxes();
msgContainer.classList.add("hide");
}

boxes.forEach((box) => {
    box.addEventListener("click",()=>{
   console.log("it clicked");

  if(turn0){
   box.innerText="0";
   box.style.color="black";
    turn0=false;
  } else{
    box.innerText="X";
    box.style.color="white";
    turn0=true;
  }
  box.disabled=true;
  checkWinner();
    });
    
});

showWinner=(winner)=>{
  msg.innerText=`Congratulations Winner  ${winner}`;
  msgContainer.classList.remove("hide");
  disabledBoxes();
};

const checkWinner=()=>{
    for(let pattern of winPattern){
        let val0=boxes[pattern[0]].innerText;
        let val1=boxes[pattern[1]].innerText;
        let val2=boxes[pattern[2]].innerText;
      
        if(val0!="" && val1!="" && val2!=""){
        if(val0===val1 && val1===val2 ){
            console.log("Winner");
            showWinner(val0);
        }
        }
    }
};

const disabledBoxes=()=>{
 for(let box of boxes){
  box.disabled=true;
 }
}
const enbleBoxes=()=>{
  for(let box of boxes){
   box.disabled=false;
   box.innerText="";
  }
 }

 resetBtn.addEventListener("click",resetGame);
 newGameBtn.addEventListener("click",resetGame); 