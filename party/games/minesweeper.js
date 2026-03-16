
function startMine(area){

let size=parseInt(prompt("地图大小，例如5表示5x5"))

let bombs=parseInt(prompt("炸弹数量"))

let total=size*size

let set=new Set()

while(set.size<bombs){
set.add(Math.floor(Math.random()*total))
}

let html=`<div class="grid" style="grid-template-columns:repeat(${size},40px)">`

for(let i=0;i<total;i++){
html+=`<div class="cell" onclick="openCell(this,${i})"></div>`
}

html+="</div>"

area.innerHTML=html

window.mine=set

}

function openCell(el,i){

if(window.mine.has(i)){
el.innerText="💣"
}else{
el.innerText="🌸"
}

}
