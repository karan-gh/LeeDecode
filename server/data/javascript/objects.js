module.exports = [
{
    title: "Student Name",

    description: "Fix the function so it returns the student's name.",

    starterCode: `function getName(student) {

    return student.username;

}`,

    solutionCode: `function getName(student) {

    return student.name;

}`,

    functionName: "getName",

    difficulty: "Easy",

    tests: [
        { input: [{ name: "Alice" }], expected: "Alice" },
        { input: [{ name: "Bob" }], expected: "Bob" }
    ]
},

{
    title: "Product Price",

    description: "Fix the function so it updates the product price to the new value.",

    starterCode: `function updatePrice(product, price) {

    product.cost = price;

    return product;

}`,

    solutionCode: `function updatePrice(product, price) {

    product.price = price;

    return product;

}`,

    functionName: "updatePrice",

    difficulty: "Easy",

    tests: [
        {
            input: [{ price: 100 }, 150],
            expected: { price: 150 }
        }
    ]
},

{
    title: "User Age",

    description: "Fix the function so it returns the user's age.",

    starterCode: `function getAge(user) {

    return user.agee;

}`,

    solutionCode: `function getAge(user) {

    return user.age;

}`,

    functionName: "getAge",

    difficulty: "Easy",

    tests: [
        { input: [{ age: 20 }], expected: 20 },
        { input: [{ age: 35 }], expected: 35 }
    ]
},

{
    title: "Book Title",

    description: "Fix the function so it returns the book title.",

    starterCode: `function getTitle(book) {

    return book.name;

}`,

    solutionCode: `function getTitle(book) {

    return book.title;

}`,

    functionName: "getTitle",

    difficulty: "Easy",

    tests: [
        { input: [{ title: "Atomic Habits" }], expected: "Atomic Habits" }
    ]
},

{
    title: "Employee ID",

    description: "Fix the function so it returns the employee ID.",

    starterCode: `function getId(employee) {

    return employee.ID;

}`,

    solutionCode: `function getId(employee) {

    return employee.id;

}`,

    functionName: "getId",

    difficulty: "Easy",

    tests: [
        { input: [{ id: 101 }], expected: 101 },
        { input: [{ id: 205 }], expected: 205 }
    ]
}
];