const prisma = require("../../config/prisma");

const getProblemsByTopic = async (topicId, userId) => {

    const topic = await prisma.topic.findUnique({

        where: {
            id: Number(topicId)
        },

        select: {
            id: true,
            title: true,

            course: {
                select: {
                    title: true
                }
            }
        }

    });

    const problems = await prisma.problem.findMany({

        where: {
            topicId: Number(topicId)
        },

        select: {
            id: true,
            title: true,
            description: true,
            starterCode: true,
            displayOrder: true,
            difficulty: true
        },

        orderBy: {
            displayOrder: "asc"
        }

    });

    const acceptedSubmissions = await prisma.submission.findMany({

        where: {
            userId,
            passed: true
        },

        select: {
            problemId: true
        }

    });

    const completedProblems = new Set(

        acceptedSubmissions.map(submission => submission.problemId)

    );

    return {

        topic,

        problems: problems.map(problem => ({

            ...problem,

            completed: completedProblems.has(problem.id)

        }))

    };

};

const getProblemById = async (problemId) => {

    return await prisma.problem.findUnique({

        where: {
            id: Number(problemId)
        },

        select: {
            id: true,
            title: true,
            description: true,
            starterCode: true,
            difficulty: true,

            topic: {
                select: {
                    title: true,

                    course: {
                        select: {
                            title: true
                        }
                    }
                }
            }
        }

    });

};

module.exports = {
    getProblemsByTopic,
    getProblemById
};