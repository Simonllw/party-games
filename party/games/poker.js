
function startPoker(area){

let players=prompt("输入玩家名称，用逗号分隔")

if(!players)return

players=players.split(",")

const suits=["♠","♥","♣","♦"]
const ranks=["A","2","3","4","5","6","7","8","9","10","J","Q","K"]

let deck=[]

suits.forEach(s=>{
ranks.forEach(r=>{
deck.push(r+s)
})
})

deck.push("🃏","🃏")

deck.sort(()=>Math.random()-0.5)

area.innerHTML="<h2>点击抽牌</h2>"

deck.forEach(card=>{

let el=document.createElement("div")
el.className="card"
el.innerText="🂠"

el.onclick=function(){
el.classList.add("open")
el.innerText=card
}

area.appendChild(el)

})

}
