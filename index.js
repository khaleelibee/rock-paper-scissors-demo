let person;
let opp = Math.ceil(Math.random()*3);

let score = {
    Win:0,
    Lose:0,
    Draw:0
}
function oppChoice(){
    switch (opp) {
        case 1:
            console.log("Opp: Rock");
            break;
        case 2:
            console.log("Opp: Paper");
            break;
        case 3:
            console.log("Opp: Scissors");
            break;    
    }
}

function result() {
    if (person === opp){console.log("Tie"); score.Draw++;}
    else if(person === 1 && opp === 3){console.log("You win");score.Win++;}
    else if(person === 2 && opp === 1){console.log("You win");score.Win++;}
    else if(person === 3 && opp === 2){console.log("You win");score.Win++;}
    else {console.log("You lose"); score.Lose++}   
}
function reset(){
    score.Win = 0;
    score.Draw = 0;
    score.Lose = 0;
    alert("Reset Successful");
}
function playGame(num) {
    person = num;
    switch (person) {
        case 1:
            console.log("You: Rock");          
            break;
        case 2:
            console.log("You: Paper");          
            break;
        case 3:
            console.log("You: Scissors");          
            break;
    }
    oppChoice();
    result();
    console.log();
    alert(`Win:${score.Win} Draw:${score.Draw} Lose:${score.Lose}`);
}