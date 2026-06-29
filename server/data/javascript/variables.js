module.exports = [
    {
        title: "Variable Swap Bug",

        description: "Fix the function so it correctly swaps two variables.",

        starterCode: `function swap(a, b) {

    let temp = a;
    a = a;
    b = temp;

    return [a, b];

}`,

        solutionCode: `function swap(a, b) {

    let temp = a;
    a = b;
    b = temp;

    return [a, b];

}`,

        functionName: "swap",

        difficulty: "Easy",

        tests: [
            {
                input: [2, 5],
                expected: [5, 2]
            },
            {
                input: [10, 20],
                expected: [20, 10]
            },
            {
                input: [-1, 8],
                expected: [8, -1]
            }
        ]
    },
{
    title: "Wrong Assignment Bug",

    description: "Fix the function so the value of x becomes 10.",

    starterCode: `function fixValue() {

    let x = 5;

    x == 10;

    return x;

}`,

    solutionCode: `function fixValue() {

    let x = 5;

    x = 10;

    return x;

}`,

    functionName: "fixValue",

    difficulty: "Easy",

    tests: [
        {
            input: [],
            expected: 10
        }
    ]
},

{
    title: "Undefined Variable Bug",

    description: "Fix the function so it returns the correct sum.",

    starterCode: `function add(a, b) {

    return c;

}`,

    solutionCode: `function add(a, b) {

    return a + b;

}`,

    functionName: "add",

    difficulty: "Easy",

    tests: [
        {
            input: [2, 3],
            expected: 5
        },
        {
            input: [10, 15],
            expected: 25
        }
    ]
},
{
    title: "Constant Reassignment Bug",

    description: "Fix the function so it returns 20 without reassigning a constant.",

    starterCode: `function getValue() {

    const x = 10;

    x = 20;

    return x;

}`,

    solutionCode: `function getValue() {

    const x = 20;

    return x;

}`,

    functionName: "getValue",

    difficulty: "Easy",

    tests: [
        {
            input: [],
            expected: 20
        }
    ]
},

{
    title: "Missing Return Bug",

    description: "Fix the function so it returns the product of two numbers.",

    starterCode: `function multiply(a, b) {

    a * b;

}`,

    solutionCode: `function multiply(a, b) {

    return a * b;

}`,

    functionName: "multiply",

    difficulty: "Easy",

    tests: [
        {
            input: [2, 5],
            expected: 10
        },
        {
            input: [7, 3],
            expected: 21
        }
    ]
},

{
    title: "Block Scope Bug",

    description: "Fix the function so the variable is accessible when returned.",

    starterCode: `function message() {

    if (true) {

        let text = "Hello";

    }

    return text;

}`,

    solutionCode: `function message() {

    let text = "Hello";

    return text;

}`,

    functionName: "message",

    difficulty: "Easy",

    tests: [
        {
            input: [],
            expected: "Hello"
        }
    ]
}

];