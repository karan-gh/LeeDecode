const prisma = require("../../config/prisma");

const getProblemsByTopic = async (topicId) => {

    return await prisma.problem.findMany({

        where: {
            topicId: Number(topicId)
        },

        select: {
            id: true,
            title: true,
            description: true,
            starterCode: true,
            displayOrder: true
        },

        orderBy: {
            displayOrder: "asc"
        }

    });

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