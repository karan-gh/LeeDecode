const prisma = require("../../config/prisma");

const getTopicsByCourse = async (courseId) => {
    return await prisma.topic.findMany({
        where: {
            courseId: Number(courseId)
        },
        orderBy: {
            displayOrder: "asc"
        }
    });
};

module.exports = {
    getTopicsByCourse
};