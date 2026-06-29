module.exports = [
{
    title: "Count to Five",

    description: "Fix the function so it returns [1, 2, 3, 4, 5].",

    starterCode: `function count() {

    const result = [];

    for(let i = 1; i < 5; i++) {
        result.push(i);
    }

    return result;

}`,

    solutionCode: `function count() {

    const result = [];

    for(let i = 1; i <= 5; i++) {
        result.push(i);
    }

    return result;

}`,

    functionName: "count",

    difficulty: "Easy",

    tests: [
        {
            input: [],
            expected: [1,2,3,4,5]
        }
    ]
},

{
    title: "Even Numbers",

    description: "Fix the function so it returns all even numbers from the array.",

    starterCode: `function evens(arr) {

    const result = [];

    for(const num of arr) {

        if(num % 2 !== 0) {
            result.push(num);
        }

    }

    return result;

}`,

    solutionCode: `function evens(arr) {

    const result = [];

    for(const num of arr) {

        if(num % 2 === 0) {
            result.push(num);
        }

    }

    return result;

}`,

    functionName: "evens",

    difficulty: "Easy",

    tests: [
        {
            input: [[1,2,3,4,5,6]],
            expected: [2,4,6]
        }
    ]
},

{
    title: "Array Total",

    description: "Fix the function so it returns the sum of all numbers.",

    starterCode: `function total(arr) {

    let sum = 0;

    for(const num of arr) {

        sum -= num;

    }

    return sum;

}`,

    solutionCode: `function total(arr) {

    let sum = 0;

    for(const num of arr) {

        sum += num;

    }

    return sum;

}`,

    functionName: "total",

    difficulty: "Easy",

    tests: [
        {
            input: [[5,10,15]],
            expected: 30
        }
    ]
},

{
    title: "Find Largest",

    description: "Fix the function so it returns the largest number.",

    starterCode: `function largest(arr) {

    let max = arr[0];

    for(const num of arr) {

        if(num < max) {
            max = num;
        }

    }

    return max;

}`,

    solutionCode: `function largest(arr) {

    let max = arr[0];

    for(const num of arr) {

        if(num > max) {
            max = num;
        }

    }

    return max;

}`,

    functionName: "largest",

    difficulty: "Easy",

    tests: [
        {
            input: [[2,8,4,10]],
            expected: 10
        }
    ]
},

{
    title: "Count Characters",

    description: "Fix the function so it returns the number of characters in the string.",

    starterCode: `function countChars(str) {

    let count = 1;

    for(const ch of str) {

        count++;

    }

    return count;

}`,

    solutionCode: `function countChars(str) {

    let count = 0;

    for(const ch of str) {

        count++;

    }

    return count;

}`,

    functionName: "countChars",

    difficulty: "Easy",

    tests: [
        {
            input: ["hello"],
            expected: 5
        },
        {
            input: ["abc"],
            expected: 3
        }
    ]
}
];