const buttons = document.querySelectorAll(".butt")
let board = ["","","","","","","","",""]
let full=0
 const newele = document.createElement("div")
let alter = true
const main = document.querySelector(".main")
const resbutt=document.querySelector("#resbutt")
resbutt.addEventListener("click",()=>{
    board=["","","","","","","","",""]
    buttons.forEach(button => {
        button.textContent=""
        newele.innerHTML=``
        main.appendChild(newele)
        buttons.forEach(btn => btn.disabled = false);
        full=0
        alter=true
    });
})
buttons.forEach((button, index) => {
   button.addEventListener("click", () => {
      if(alter && board[index]==""){
        button.textContent="X"
        alter=!alter
        board[index]='X'
        full++
        checkwin("X")
      }
      else if(!alter && board[index]==""){
        button.textContent="O"
        alter=!alter
        board[index]='O'
        full++
        checkwin("O")
      }
   })

})
function checkwin(char) {
    const winCombos = [
        [0,1,2], [3,4,5], [6,7,8], 
        [0,3,6], [1,4,7], [2,5,8], 
        [0,4,8], [2,4,6]           
    ];
    for (let combo of winCombos) {
        if (
            board[combo[0]] === char &&
            board[combo[1]] === char &&
            board[combo[2]] === char
        ) {
           
            newele.innerHTML=`
            <h1> the winner is ${char}`
            main.appendChild(newele)
            buttons.forEach(btn => btn.disabled = true);
            return;
        }
    }
    if (full === 9) {
        alert("It's a draw!");
    }
}
