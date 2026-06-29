const express = require("express");

const router = express.Router();

const submissionController =
    require("./submissions.controller");

router.post("/", submissionController.submit);

module.exports = router;