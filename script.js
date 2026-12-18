const target='phantom'.toUpperCase()

const words=['example','prfrfrf','rfrfrfr']

const ans=words[Math.floor(Math.random()*words.length)].toUpperCase()

const board= document.getElementById('board')
let row=0;
let column=0;
let currentrow=0;
let currentcolumn=0;
let guess=''
let diff=0;
let pguess=ans
let height=100;

const keys = [
    ['Q' , 'W' , 'E' , 'R' , 'T' , 'Y' , 'U' , 'I' , 'O' ,'P'],
    ['A' , 'S' , 'D' , 'F' , 'G' , 'H' , 'J' , 'K' , 'L'],
    ['ENTER' , 'Z' , 'X' , 'C' , 'V', 'B', 'N' ,'M' , '⌫']
]

const keyboard = document.getElementById('keyboard')

makerow();

function makerow(){
    currentcolumn=0;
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
    guess=''
}

function firstrow(){
    for (let i=0;i<7;i++){
        const tile= document.getElementById(`tiler0c${i}`)
        tile.textContent=ans[i];
        guess+=ans[i];
    }
    for (let i=0;i<7;i++){
        const tile= document.getElementById(`tiler0c${i}`);
        if (target[i]==guess[i]){
            tile.style.backgroundColor = 'beige'
            tile.style.color = 'black'
        }
    }
    makerow();

}



document.addEventListener('keydown', function (e){
    const key = e.key.toUpperCase();


    if (currentcolumn<0){
            currentcolumn=0
    }
    if (e.key==='Backspace'){
        guess=guess.slice(0,-1)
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

function check(){
    alert(guess)
    for (let i=0;i<7;i++){
        if (pguess[i]!=guess[i]){
            diff++;
        }
    }
    if(diff!=1){
        diff=0
    }
    else{
        colorcheck();
        pguess=guess;
        diff=0;
        row++;
        makerow();
        currentrow++;
    }
}

function colorcheck(){
    for (let i=0;i<7;i++){
        const tile= document.getElementById(`tiler${currentrow}c${i}`);
        if (target[i]==guess[i]){
            tile.style.backgroundColor = 'beige'
            tile.style.color = 'black'
        }
    }
}

keys.forEach(key=>{
    const row = document.createElement('div')
    row.classList.add('keyboardrow')

    key.forEach(alpha=>{
        const button = document.createElement('button')
        button.textContent= alpha;
        button.classList.add('keyadded')
        button.dataset.keyadded = alpha

        row.appendChild(button)

        if (alpha==='ENTER' || alpha==='⌫' ){
            button.classList.add('beige')
        }

    button.addEventListener('click', function(){
            if (currentcolumn<0){
                currentcolumn=0
            }
            if (button.textContent!=='ENTER' && button.textContent!=='⌫'){
                if (currentcolumn<7){
                    const tile= document.getElementById(`tiler${currentrow}c${currentcolumn}`)
                    tile.textContent=button.textContent;
                    guess+=button.textContent;
                    currentcolumn++;
                }
            }
            else if (button.textContent=='⌫'){
                guess=guess.slice(0,-1)
                currentcolumn--;
                const tile= document.getElementById(`tiler${currentrow}c${currentcolumn}`)
                tile.textContent ='';
            }
            else if(button.textContent=='ENTER' && currentcolumn==7){
                check();
            }
        })
    })

    keyboard.appendChild(row)
   
})

