//Abner Dos Santos Almeida 76030
let firstName = "Mary";
let lastName = "Murphy";
let favSinger = "Bono";

console.log(`Hi! My name is ${firstName} ${lastName} and my favourite is ${favSinger} `);

let someText = "JavaScript super fun!";

console.log(`the string lengh is: ${someText.lengh}`);

console.log(`the first character is: ${someText[0]}`);

console.log(`the first character is: ${someText[someText.length-1]}`);

let cityInput = " londON ";

console.log(`Empty spaces removed: ${cityInput.trim()}`);
console.log(`Empty spaces removed and uppercase: ${cityInput.trim().toUpperCase()}`);

let tempCelsius = 25;

let tempFaren = tempCelsius * 9/5 + 32;
console.log(`25 Celsius is ${tempFaren} Farenheit.`);

let score = 0;
score += 10;
score = score * 2;
score++; /// add +1 if is -- is -1
console.log(`Final Score; ${score}`);

function calcArea(x,y){

    return(x * y);
}

let result = calcArea(12,20);
console.log(`Area of rectangle 12 by 20: ${result}`);


// === DATA TYPE COERCION ===
    
// + operator examples
console.log(5 + "10");     // "510" (string concatenation)
console.log("5" + 10);     // "510" (string concatenation)
console.log("5" + "10");   // "510" (string concatenation)
        
// -, * and / operator examples
console.log(5 - "10");     // -5 (number subtraction)
console.log("5" * 10);     // 50 (number multiplication)
console.log("5" / "10");   // 0.5 (number division)

// Function to demonstrate type coercion
function demonstrateCoercion(value1, value2) {
    console.log(`Addition: ${value1} + ${value2} = ${value1 + value2}`);
    console.log(`Subtraction: ${value1} - ${value2} = ${value1 - value2}`);
    console.log(`Multiplication: ${value1} * ${value2} = ${value1 * value2}`);
    console.log(`Division ${value1} / ${value2} = ${value1 / value2}`);
}
    
demonstrateCoercion(5, "10");
demonstrateCoercion("5", 10);