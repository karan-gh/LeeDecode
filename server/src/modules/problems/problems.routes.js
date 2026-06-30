const express = require("express");

const router = express.Router();

const problemController = require("./problems.controller");
const authMiddleware = require("../../middlewares/auth.middleware");

router.get("/topic/:topicId", authMiddleware, problemController.getProblemsByTopic);

router.get("/:problemId", problemController.getProblemById);

module.exports = router;