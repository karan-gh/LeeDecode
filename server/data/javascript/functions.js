module.exports = [
{
    title: "Missing Return",

    description: "Fix the function so it returns the square of a number.",

    starterCode: `function square(n) {

    n * n;

}`,

    solutionCode: `function square(n) {

    return n * n;

}`,

    functionName: "square",

    difficulty: "Easy",

    tests: [
        { input: [5], expected: 25 },
        { input: [8], expected: 64 }
    ]
},

{
    title: "Wrong Function Call",

    description: "Fix the function so greet() is actually called.",

    starterCode: `function greet() {

    return "Hello";

}

function run() {

    return greet;

}`,

    solutionCode: `function greet() {

    return "Hello";

}

function run() {

    return greet();

}`,

    functionName: "run",

    difficulty: "Easy",

    tests: [
        { input: [], expected: "Hello" }
    ]
},

{
    title: "Missing Parameter",

    description: "Fix the function so it accepts two parameters.",

    starterCode: `function add(a) {

    return a + b;

}`,

    solutionCode: `function add(a, b) {

    return a + b;

}`,

    functionName: "add",

    difficulty: "Easy",

    tests: [
        { input: [3,4], expected: 7 },
        { input: [10,5], expected: 15 }
    ]
},

{
    title: "Wrong Return Value",

    description: "Fix the function so it returns the larger number.",

    starterCode: `function max(a,b){

    return a < b;

}`,

    solutionCode: `function max(a,b){

    return a > b ? a : b;

}`,

    functionName: "max",

    difficulty: "Easy",

    tests: [
        { input: [3,5], expected: 5 },
        { input: [10,2], expected: 10 }
    ]
},

{
    title: "Forgot Parentheses",

    description: "Fix the function so it returns today's year.",

    starterCode: `function getYear(){

    return new Date().getFullYear;

}`,

    solutionCode: `function getYear(){

    return new Date().getFullYear();

}`,

    functionName: "getYear",

    difficulty: "Easy",

    tests: [
        {
            input: [],
            expected: new Date().getFullYear()
        }
    ]
}
];