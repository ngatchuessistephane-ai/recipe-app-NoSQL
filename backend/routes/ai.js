const express = require("express")
const { askGemini } = require("../controller/aiController")

const router = express.Router()

router.post("/ask", askGemini)

module.exports = router
