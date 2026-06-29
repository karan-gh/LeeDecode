const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const variableProblems = require("../data/javascript/variables");
const functionProblems = require("../data/javascript/functions");
const arrayProblems = require("../data/javascript/arrays");
const objectProblems = require("../data/javascript/objects");
const loopProblems = require("../data/javascript/loops");

const topics = [
    {
        title: "Variables",
        problems: variableProblems
    },
    {
        title: "Functions",
        problems: functionProblems
    },
    {
        title: "Arrays",
        problems: arrayProblems
    },
    {
        title: "Objects",
        problems: objectProblems
    },
    {
        title: "Loops",
        problems: loopProblems
    }
];

async function main() {

    let course = await prisma.course.findFirst({
        where: {
            title: "JavaScript"
        }
    });

    if (!course) {
        course = await prisma.course.create({
            data: {
                title: "JavaScript",
                description: "Learn JavaScript Debugging",
                displayOrder: 1
            }
        });
    }

    await prisma.testCase.deleteMany();
    await prisma.problem.deleteMany();
    await prisma.topic.deleteMany();

    for (let t = 0; t < topics.length; t++) {

        const currentTopic = topics[t];

        const topic = await prisma.topic.create({

            data: {

                title: currentTopic.title,

                displayOrder: t + 1,

                courseId: course.id

            }

        });

        for (let i = 0; i < currentTopic.problems.length; i++) {

            const problem = currentTopic.problems[i];

            await prisma.problem.create({

                data: {

                    title: problem.title,

                    description: problem.description,

                    starterCode: problem.starterCode,

                    solutionCode: problem.solutionCode,

                    functionName: problem.functionName,

                    difficulty: problem.difficulty,

                    displayOrder: i + 1,

                    topicId: topic.id,

                    testCases: {

                        create: problem.tests.map(test => ({

                            testCode: JSON.stringify(test)

                        }))

                    }

                }

            });

        }

    }

    console.log("Database seeded successfully.");

}

main()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect();
    });