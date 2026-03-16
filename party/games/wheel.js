
function startWheel(area){

let names=prompt("输入玩家名称，用逗号分隔")

if(!names)return

let players=names.split(",")

area.innerHTML=`
<canvas id="wheel" width="320" height="320"></canvas>
<br>
<button onclick="spin()">旋转</button>
<div id="result"></div>
`

let canvas=document.getElementById("wheel")
let ctx=canvas.getContext("2d")

let angle=360/players.length

players.forEach((p,i)=>{

ctx.beginPath()
ctx.moveTo(160,160)

ctx.arc(160,160,160,i*angle*Math.PI/180,(i+1)*angle*Math.PI/180)

ctx.fillStyle=`hsl(${i*60},70%,60%)`
ctx.fill()

ctx.fillStyle="black"
ctx.fillText(p,140,80)

})

window.players=players

}

function spin(){

let r=Math.floor(Math.random()*players.length)

setTimeout(()=>{
document.getElementById("result").innerHTML="🎯 "+players[r]
},2000)

}
