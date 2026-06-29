const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {

    let course = await prisma.course.findFirst();

    if (!course) {
        course = await prisma.course.create({
            data: {
                title: "JavaScript",
                description: "Learn JavaScript Debugging",
                displayOrder: 1
            }
        });
    }

    let variablesTopic = await prisma.topic.findFirst({
        where: {
            title: "Variables"
        }
    });

    if (!variablesTopic) {
        variablesTopic = await prisma.topic.create({
            data: {
                title: "Variables",
                displayOrder: 1,
                courseId: course.id
            }
        });
    }

    const problemCount = await prisma.problem.count();

    if (problemCount === 0) {

        await prisma.problem.create({

            data: {

                title: "Variable Swap Bug",

                functionName: "swap",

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

                displayOrder: 1,

                topicId: variablesTopic.id,

                testCases: {
                    create: [
                        {
                            testCode: JSON.stringify({
                                input: [2, 5],
                                expected: [5, 2]
                            })
                        },
                        {
                            testCode: JSON.stringify({
                                input: [10, 20],
                                expected: [20, 10]
                            })
                        },
                        {
                            testCode: JSON.stringify({
                                input: [-1, 8],
                                expected: [8, -1]
                            })
                        }
                    ]
                }

            }

        });

        console.log("Problem and test cases seeded.");

    } else {

        console.log("Problem already exists.");

    }

}

main()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect();
    });