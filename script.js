const target='phantom'

const words=['']

const ans='example'

const board= document.getElementById('board')
let row=0;
let column=0;
let currentrow=0;
let currentcolumn=0;
let guess=''

makerow();

function makerow(){
    for (let i=0;i<7;i++){
        const tile = document.createElement('div')
        tile.id=`tiler${row}c${i}`
        tile.classList.add('tile');
        board.appendChild(tile);
        
    }
    if (currentrow==0){
        currentrow=1;
        row=1;
        firstrow();
    }
}

function firstrow(){
    for (let i=0;i<7;i++){
        const tile= document.getElementById(`tiler0c${i}`)
        tile.textContent=ans[i].toUpperCase();
        guess+=ans[i].toUpperCase();
    }
    makerow();
}



document.addEventListener('keydown', function (e){
    const key = e.key.toUpperCase();


    if (currentcolumn<0){
            currentcolumn=0
    }
    if (e.key==='Backspace'){
        currentcolumn--;
        const tile= document.getElementById(`tiler${currentrow}c${currentcolumn}`)
        tile.textContent ='';
        
    }
    else if (e.key==='Enter' && currentcolumn==7){
        check();
    }
    else if (/^[a-zA-Z]$/.test(e.key)){
        if (currentcolumn<7){
            const tile= document.getElementById(`tiler${currentrow}c${currentcolumn}`)
            tile.textContent=key;
            guess+=key;
            currentcolumn++;
        }
    }
} )