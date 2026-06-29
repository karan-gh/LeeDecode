const topicService = require("./topics.service");

const getTopicsByCourse = async (req, res) => {
    try {
        const topics = await topicService.getTopicsByCourse(req.params.courseId);

        res.status(200).json({
            success: true,
            topics
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getTopicsByCourse
};