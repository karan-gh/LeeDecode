const express = require("express");

const router = express.Router();

const topicController = require("./topics.controller");

router.get("/:courseId", topicController.getTopicsByCourse);

module.exports = router;