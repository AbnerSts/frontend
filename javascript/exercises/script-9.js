//Abner Dos Santos Almeida 76030
// ======== ANONYMOUS FUNCTIONS ========

// Anonymous function	
const showGreeting = function () {
	console.log('Hello from anonymous function');
};

showGreeting(); // Hello from anonymous function
// ======== ARITHMETIC ANONYMOUS FUNCTIONS ========
const addTwoNums = function (num1, num2) {
    return num1 + num2;
};

const subtractTwoNums = function (num1, num2) {
    return num1 - num2;
};

const multiplyTwoNums = function (num1, num2) {
    return num1 * num2;
};

const divideTwoNums = function (num1, num2) {
    return num1 / num2;
};

// Call the functions with sample arguments and log results
let resultAdd = addTwoNums(8,2);
console.log(`Addition result: ${resultAdd}`);

let resultSubtract = subtractTwoNums(8,2);
console.log(`Subtraction result: ${resultSubtract}`);

let resultMultiply = multiplyTwoNums(8,2);
console.log(`Multiplication result: ${resultMultiply}`);

let resultDivide = divideTwoNums(8,2);
console.log(`Division result: ${resultDivide}`);

/* Calculator function that accepts function expression
as an argument */

function doCalculation(num1, num2, operation) {
    return operation(num1, num2);
}

let resultCalcAdd = doCalculation(10, 5, addTwoNums); 
console.log(`Calculator addition result: ${resultCalcAdd}`);// 15
let resultCalcSubtract = doCalculation(10, 5, subtractTwoNums); 
console.log(`Calculator subtraction result: ${resultCalcSubtract}`);// 5
let resultCalcMultiply = doCalculation(10, 5, multiplyTwoNums); 
console.log(`Calculator multiplication result: ${resultCalcMultiply}`);// 50
let resultCalcDivide = doCalculation(10, 5, divideTwoNums); 
console.log(`Calculator division result: ${resultCalcDivide}`);// 2

// ======== ARROW FUNCTIONS ========

// Arrow function
const helloFromArrow = () => {
    console.log('Hello from arrow function');
};

// Call the arrow function using the variable name
helloFromArrow();

// Arrow function without parentheses around single parameter
const greetNoParen = name => {
    return `Hello, ${name}!`;
};

const greetingNoParen = greetNoParen("Mary");
console.log(greetingNoParen); // Hello, Mary!


// Immediately-invoked anonymous function
(function() {
    console.log("Hello from immediately-invoked anonymous function");
})();

// Immediately invoked arrow functions
(() => {
    console.log("Hello from arrow function");
})();

// With parameters
((name, age) => {
    console.log(`Processing ${name}, age ${age}`);
    return `Processed ${name}`;
})('John', 30);


///////////////////////////////////////////////////////////////////////Tasks;

const FormatName = function (FirstName, SecondName) {
	console.log(`${FirstName} ${SecondName.toUpperCase()}`);
};

FormatName("Abner", "Santos");
 ////////////////////////////////////////////////////////////////////////////////////

const CalculateAverage = function (n1, n2, n3){
    console.log(n1 + n2 + n3) /3;
};

let resultAverage = CalculateAverage (1,2,3);

/////////////////////////////////////////////////////////////////////////////////////

/// ICreate these arrow functions that work with multiple parameters:
///Create combineWords that takes two strings and joins them with a space
///Create calculateArea that computes the area of a rectangle (width × height)
///Create calculateVolume that computes the volume of a box (width × height × depth)

const joinTwoStrings = (string1, string2) => string1 +" "+ string2;
let resultTwoStrings = joinTwoStrings("County", "Dublin");
console.log(`resultTwoStrings: ${resultTwoStrings}`);

const calculateAR = (width, height) => width * height
let ResultCalculate = calculateAR(10,5);
console.log(`Area of Retangle: ${ResultCalculate}`);

const doVolumeBox = (width, height, depth) => width * height * depth;
let resultVolume = doVolumeBox(4, 20 ,10);
console.log(`Volume of Box: ${resultVolume}`);