const target='cake'.toUpperCase()

const words = ["tail","horn","mask","code","fore","salt","mall","fire","rack","list","some","host","poll","life","torn","date","lime","tile","rich","pill","duke","just","main","went","copy","live","jump","june","home","calm","told","done","roll","corn","yell","fail","burn","rope","fact","lamb","bend","mood","nose","doll","tube","type","moth","sail","paid","rice","curl","harm","mind","fell","golf","wise","cell","said","loan","dude","full","rain","most","tank","rule","sell","dove","soak","disc","hook","join","coin","raid","chin","wife","nine","fork","tent","will","book","belt","gain","pure","damp","bell","tore","hide","mend","easy","leak","five","move","pace","sing","hill","dust","fist","fast","tire","hire"]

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
let state=''
let step=0

const keys = [
    ['Q' , 'W' , 'E' , 'R' , 'T' , 'Y' , 'U' , 'I' , 'O' ,'P'],
    ['A' , 'S' , 'D' , 'F' , 'G' , 'H' , 'J' , 'K' , 'L'],
    ['ENTER' , 'Z' , 'X' , 'C' , 'V', 'B', 'N' ,'M' , '⌫']
]
const wordlength=4;
const keyboard = document.getElementById('keyboard')

makerow();

function makerow(){
    currentcolumn=0;
    for (let i=0;i<wordlength;i++){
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
    for (let i=0;i<wordlength;i++){
        const tile= document.getElementById(`tiler0c${i}`)
        tile.textContent=ans[i];
        guess+=ans[i];
    }
    for (let i=0;i<wordlength;i++){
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
    else if (e.key==='Enter' && currentcolumn==wordlength){
        check();
    }
    else if (/^[a-zA-Z]$/.test(e.key)){
        if (currentcolumn<wordlength){
            const tile= document.getElementById(`tiler${currentrow}c${currentcolumn}`)
            tile.textContent=key;
            guess+=key;
            currentcolumn++;
        }
    }
} )

async function check(){

    
    await checkdic()
    if (state=='true'){
        for (let i=0;i<wordlength;i++){
            if (pguess[i]!=guess[i]){
                diff++;
            }
        }
        if(diff!=1){
            diff=0
        }
        else{
            if (target==guess){
                board.style.display='none'
                keyboard.style.display='none';
                document.getElementById('announce').innerHTML= '';
                document.getElementById('steps').innerHTML= '';
                document.getElementById('eval').style.display= 'flex';
            }
            colorcheck();
            pguess=guess;
            diff=0;
            row++;
            makerow();
            currentrow++;
            step++;
            document.getElementById('steps').innerHTML= 'Steps: '+step;
        }
        state=''
    }
    else{
        for (let i=0;i<wordlength;i++){
            const tile= document.getElementById(`tiler${currentrow}c${i}`)
            tile.animate(
                [
                    {transform: 'translateX(0)'},
                    {transform: 'translateX(10px)'},
                    {transform: 'translateX(-10px)'},
                    
                    {transform: 'translateX(10px)'},
                    {transform: 'translateX(0)'}
                ],
                {
                    duration: 400,
                    easing: 'ease-in-out'
                }
            )
        }
    }
    
}

function colorcheck(){
    for (let i=0;i<wordlength;i++){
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
                if (currentcolumn<wordlength){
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
            else if(button.textContent=='ENTER' && currentcolumn==wordlength){
                check();
            }
        })
    })

    keyboard.appendChild(row)
   
})

async function checkdic(){
    const words = guess.trim().toLowerCase();
    try{
        const checker = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${words}`);
        if (checker.ok){
            state='true'
        }
        else{
            state='false'
        }
    } catch(e){
        state='false'
    }
}

