const target='phantom'

const words=['']

const board= document.getElementById('board')
let row=0;

function makerow(){
    for (let i=0;i<7;i++){
        const tile = document.createElement('div')
        tile.id=`tiler${row}c${i}`
        tile.classList.add('tile');
        board.appendChild(tile)
    }
}

makerow();