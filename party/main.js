
function loadGame(type){

const area=document.getElementById("game")

if(type==="poker") startPoker(area)
if(type==="bomb") startBomb(area)
if(type==="wheel") startWheel(area)
if(type==="mine") startMine(area)

}
