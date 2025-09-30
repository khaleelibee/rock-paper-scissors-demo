let person;
let opp = Math.ceil(Math.random()*3);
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
    if (person === opp) console.log("Tie");
    else if(person === 1 && opp === 3) console.log("You win");
    else if(person === 2 && opp === 1) console.log("You win");
    else if(person === 3 && opp === 2) console.log("You win");
    else console.log("You lose");   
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
}