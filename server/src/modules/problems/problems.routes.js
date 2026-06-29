const express = require("express");

const router = express.Router();

const problemController = require("./problems.controller");

router.get("/topic/:topicId", problemController.getProblemsByTopic);

router.get("/:problemId", problemController.getProblemById);

module.exports = router;