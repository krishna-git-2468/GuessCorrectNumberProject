let input = document.getElementById("userInput");
let result = document.getElementById("gameResult");
let randomvalue = Math.ceil(Math.random()*100);
console.log(randomvalue);

function checkGuess(){
    let value = parseInt(input.value);
    if(value == randomvalue){
        result.textContent="Congratulation! you got it right";
        result.style.backgroundColor="Green";
    }
    else if(value > randomvalue){
        result.textContent="Too High, Try Again!";
        result.style.backgroundColor="Orange";
    }
    else if(value < randomvalue){
        result.textContent="Too Low, Try Again!";
        result.style.backgroundColor="Red";
    }
    else{
        result.textContent = "Please Provid A Valid Input";
        result.style.backgroundColor=" #ffcccc";
    }
}