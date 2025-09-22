const express = require("express");
const router = express.Router();
const {
  getMessages,
  createMessage,
} = require("../controllers/MessagesControler");

router.get("/", getMessages);
router.post("/new", createMessage);

module.exports = router;
