const prisma = require("../../config/prisma");

const getAllCourses = async () => {
    return await prisma.course.findMany({
        orderBy: {
            displayOrder: "asc"
        }
    });
};

module.exports = {
    getAllCourses
};