const problemService = require("./problems.service");

const getProblemsByTopic = async (req, res) => {

    try {

            const data = await problemService.getProblemsByTopic(
                req.params.topicId,
                req.user.id
            );
            
        res.status(200).json({
            success: true,
            topic: data.topic,
            problems: data.problems
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const getProblemById = async (req, res) => {

    try {

        const problem = await problemService.getProblemById(req.params.problemId);

        res.status(200).json({
            success: true,
            problem
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    getProblemsByTopic,
    getProblemById
};