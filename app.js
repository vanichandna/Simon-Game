let body = document.querySelector('body');
let level = document.querySelector('#level');
let container = document.querySelector('.container');
let levelNo = 0;
let gameSeq = [];
let userSeq = [];
let btns = {1: 'yellow', 2: 'blue', 3: 'red', 4: 'green'};
let gameStarted = false;

function getBtn() {
    let btnNo = Math.floor(Math.random() * 4 + 1);
    let className = btns[btnNo];
    return className;
}

function flashButton(className) {
    let btn = document.querySelector(`.${className}`);
    btn.classList.remove(className);
    setTimeout(function() {
        btn.classList.add(className);
    },500);
}

function levelUp() {
    levelNo++;
    level.innerText = `Level ${levelNo}`;
    let btnClass = getBtn();
    gameSeq.push(btnClass);
    flashButton(btnClass);
}

body.addEventListener("keypress", function() {
    if (gameStarted == false) {
        gameStarted = true;
        levelUp();
    }
})

function checkSeq() {
    let len = userSeq.length;
    if(userSeq[len - 1] != gameSeq[len - 1]) {
        level.innerText = `Game Over. Your score is ${levelNo - 1}. Press any key to play again.`;
        gameStarted = false;
        levelNo = 0;
    }
    else if (len == levelNo)
    {
        userSeq = [];
        setTimeout(levelUp, 1000);
    }
}

container.addEventListener("click", function(event) {
    if(gameStarted == true) {
        if (event.target.matches('div.red'))
        {
            userSeq.push('red');
            flashButton('red');
        }
        else if (event.target.matches('div.green')) {
            userSeq.push('green');
            flashButton('green');
        }
        else if (event.target.matches('div.yellow')) {
            userSeq.push('yellow');
            flashButton('yellow');
        }
        else if (event.target.matches('div.blue')) {
            userSeq.push('blue');
            flashButton('blue');
        }
        checkSeq();
    
    }    

})