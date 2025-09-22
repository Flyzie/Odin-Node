const messages = require("../db");

function getAllMessages() {
  return messages;
}

function postMessage(text, user) {
  const message = {
    text: text,
    user: user,
    date: new Date(),
  };

  messages.push(message);
}

module.exports = { getAllMessages, postMessage };
