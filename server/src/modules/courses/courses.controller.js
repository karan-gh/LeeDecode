const courseService = require("./courses.service");

const getAllCourses = async (req, res) => {
    console.log("Hello");
    try {
        const courses = await courseService.getAllCourses();

        res.status(200).json({
            success: true,
            courses
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getAllCourses
};