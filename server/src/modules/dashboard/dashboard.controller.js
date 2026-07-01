const dashboardService = require("./dashboard.service");

const getAnalytics = async (req, res) => {

    try {

        const analytics = await dashboardService.getAnalytics(req.user.id);
        res.json({
            success: true,
            analytics
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    getAnalytics
};