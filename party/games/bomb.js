
function startBomb(area){

let max=parseInt(prompt("最大范围(例如100)"))

let bomb=Math.floor(Math.random()*max)

let min=0

area.innerHTML=`
<h2>数字炸弹</h2>
范围 <span id="range">0-${max}</span>
<br><br>
<input id="num">
<button onclick="bombGuess()">猜</button>
<div id="bombResult"></div>
`

window.bombNumber=bomb
window.bombMin=min
window.bombMax=max

}

function bombGuess(){

let v=parseInt(document.getElementById("num").value)

if(v==window.bombNumber){
document.getElementById("bombResult").innerHTML="💥 BOOM"
return
}

if(v<window.bombNumber){
window.bombMin=v
}else{
window.bombMax=v
}

document.getElementById("range").innerText=window.bombMin+"-"+window.bombMax

}
