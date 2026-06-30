const express = require("express");

const router = express.Router();

const submissionController = require("./submissions.controller");
const authMiddleware = require("../../middlewares/auth.middleware");

router.post("/", authMiddleware, submissionController.submit);

module.exports = router;