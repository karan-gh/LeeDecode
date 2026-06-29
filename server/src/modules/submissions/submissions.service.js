const prisma = require("../../config/prisma");

const submitCode = async (problemId, code) => {

    const problem = await prisma.problem.findUnique({
        where: {
            id: Number(problemId)
        }
    });

    if (!problem) {
        throw new Error("Problem not found");
    }

    const tests = await prisma.testCase.findMany({
        where: {
            problemId: Number(problemId)
        }
    });

    let userFunction;

    try {

        const fn = new Function(
            code + `\nreturn ${problem.functionName};`
        );

        userFunction = fn();

    } catch {

        return {
            passed: false,
            message: "Code has syntax errors."
        };

    }

    for (const test of tests) {

        const { input, expected } = JSON.parse(test.testCode);

        let output;

        try {

            output = userFunction(...input);

        } catch {

            return {
                passed: false,
                message: "Runtime Error"
            };

        }

        if (JSON.stringify(output) !== JSON.stringify(expected)) {

            return {
                passed: false,
                message: "Wrong Answer"
            };

        }

    }

    return {
        passed: true,
        message: "Accepted"
    };

};

module.exports = {
    submitCode
};