const problemService = require("./problems.service");

const getProblemsByTopic = async (req, res) => {

    try {

        const problems = await problemService.getProblemsByTopic(req.params.topicId);

        res.status(200).json({
            success: true,
            problems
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