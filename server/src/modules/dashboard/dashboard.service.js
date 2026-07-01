const prisma = require("../../config/prisma");

const getAnalytics = async (userId) => {

    const totalProblems = await prisma.problem.count();

    const submissions = await prisma.submission.findMany({

        where: {
            userId
        },

        select: {
            passed: true,

            problemId: true,

            problem: {
                select: {
                    difficulty: true
                }
            }
        }

    });

    const accepted = submissions.filter(submission => submission.passed);

    const solvedProblems = new Set(

        accepted.map(submission => submission.problemId)

    );

    const overallSolved = solvedProblems.size;

    const totalSubmissions = submissions.length;

    const accuracy = totalSubmissions === 0
        ? 0
        : Math.round((accepted.length / totalSubmissions) * 100);

    const easySolved = new Set(

        accepted
            .filter(submission => submission.problem.difficulty === "Easy")
            .map(submission => submission.problemId)

    ).size;

    const mediumSolved = new Set(

        accepted
            .filter(submission => submission.problem.difficulty === "Medium")
            .map(submission => submission.problemId)

    ).size;

    const hardSolved = new Set(

        accepted
            .filter(submission => submission.problem.difficulty === "Hard")
            .map(submission => submission.problemId)

    ).size;

    return {

        overallSolved,

        totalProblems,

        accuracy,

        easySolved,

        mediumSolved,

        hardSolved

    };

};


module.exports = {
    getAnalytics
};