const { getAllMessages, postMessage } = require("../models/MessagesModel");

function getMessages(req, res, next) {
  try {
    const messages = getAllMessages();
    res.send(`All messages:: ${JSON.stringify(messages)}`);
  } catch (error) {
    next(error);
  }
}

function createMessage(req, res, next) {
  const { text, user } = req.body;

  try {
    if (!text || !user) {
      return res.status(400).send("Text and user are required");
    }

    postMessage(text, user);
    res.send(`Created a new message from ${user}: ${text}`);
  } catch (error) {
    next(error);
  }
}

module.exports = { getMessages, createMessage };
