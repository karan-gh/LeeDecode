const submissionService = require("./submissions.service");

const submit = async (req, res) => {

    try {

            const { problemId, code } = req.body;

            const result = await submissionService.submitCode(
                req.user.id,
                problemId,
                code
            );

        res.json(result);

    } catch (error) {

        res.status(500).json({
            passed: false,
            message: error.message
        });

    }

};

module.exports = {
    submit
};