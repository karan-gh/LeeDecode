module.exports = [
{
    title: "First Element",

    description: "Fix the function so it returns the first element of the array.",

    starterCode: `function first(arr) {

    return arr[1];

}`,

    solutionCode: `function first(arr) {

    return arr[0];

}`,

    functionName: "first",

    difficulty: "Easy",

    tests: [
        { input: [[5, 8, 10]], expected: 5 },
        { input: [["a", "b"]], expected: "a" }
    ]
},

{
    title: "Array Sum",

    description: "Fix the function so it returns the sum of all elements.",

    starterCode: `function sum(arr) {

    let total = 0;

    for (let i = 0; i < arr.length; i++) {
        total -= arr[i];
    }

    return total;

}`,

    solutionCode: `function sum(arr) {

    let total = 0;

    for (let i = 0; i < arr.length; i++) {
        total += arr[i];
    }

    return total;

}`,

    functionName: "sum",

    difficulty: "Easy",

    tests: [
        { input: [[1,2,3]], expected: 6 },
        { input: [[5,5]], expected: 10 }
    ]
},

{
    title: "Last Element",

    description: "Fix the function so it returns the last element of the array.",

    starterCode: `function last(arr) {

    return arr[arr.length];

}`,

    solutionCode: `function last(arr) {

    return arr[arr.length - 1];

}`,

    functionName: "last",

    difficulty: "Easy",

    tests: [
        { input: [[1,2,3]], expected: 3 },
        { input: [["x","y"]], expected: "y" }
    ]
},

{
    title: "Double Values",

    description: "Fix the function so every element is doubled.",

    starterCode: `function double(arr) {

    return arr.map(x => x);

}`,

    solutionCode: `function double(arr) {

    return arr.map(x => x * 2);

}`,

    functionName: "double",

    difficulty: "Easy",

    tests: [
        { input: [[1,2,3]], expected: [2,4,6] },
        { input: [[4]], expected: [8] }
    ]
},

{
    title: "Contains Number",

    description: "Fix the function so it correctly checks whether the number exists.",

    starterCode: `function contains(arr, n) {

    return arr.includes = n;

}`,

    solutionCode: `function contains(arr, n) {

    return arr.includes(n);

}`,

    functionName: "contains",

    difficulty: "Easy",

    tests: [
        { input: [[1,2,3],2], expected: true },
        { input: [[1,2,3],5], expected: false }
    ]
}
];