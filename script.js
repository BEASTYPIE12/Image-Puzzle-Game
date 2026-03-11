const upload = document.getElementById("upload")
const puzzle = document.getElementById("puzzle")
const reference = document.getElementById("referenceImage")
const sizeSelect = document.getElementById("size")
const message = document.getElementById("message")

let size = 3
let imageURL = ""

upload.addEventListener("change", function(){

const file = this.files[0]

if(!file) return

imageURL = URL.createObjectURL(file)

reference.src = imageURL

createPuzzle()

})

sizeSelect.addEventListener("change", ()=>{

size = parseInt(sizeSelect.value)

createPuzzle()

})

function createPuzzle(){

if(!imageURL) return

puzzle.innerHTML=""
message.textContent=""

puzzle.style.gridTemplateColumns = `repeat(${size},1fr)`
puzzle.style.gridTemplateRows = `repeat(${size},1fr)`

let order=[]

for(let i=0;i<size*size;i++){

order.push(i)

}

order.sort(()=>Math.random()-0.5)

order.forEach(pos=>{

let piece=document.createElement("div")

piece.className="piece"

let x = pos % size
let y = Math.floor(pos/size)

piece.style.backgroundImage=`url(${imageURL})`
piece.style.backgroundPosition=`${-x*(420/size)}px ${-y*(420/size)}px`

piece.dataset.correct=pos

piece.draggable=true

piece.addEventListener("dragstart",dragStart)
piece.addEventListener("dragover",dragOver)
piece.addEventListener("drop",drop)

puzzle.appendChild(piece)

})

}

let dragged

function dragStart(){

dragged=this

}

function dragOver(e){

e.preventDefault()

}

function drop(){

let temp=this.style.backgroundPosition
let tempCorrect=this.dataset.correct

this.style.backgroundPosition=dragged.style.backgroundPosition
this.dataset.correct=dragged.dataset.correct

dragged.style.backgroundPosition=temp
dragged.dataset.correct=tempCorrect

// SNAP ANIMATION
this.classList.add("snap")
dragged.classList.add("snap")

setTimeout(()=>{
this.classList.remove("snap")
dragged.classList.remove("snap")
},250)

checkWin()

}

function checkWin(){

let pieces=document.querySelectorAll(".piece")

let win=true

pieces.forEach((piece,index)=>{

if(piece.dataset.correct!=index){

win=false

}

})

if(win){

message.textContent="🎉 Puzzle Completed!"

}

}

function restartPuzzle(){

createPuzzle()

}