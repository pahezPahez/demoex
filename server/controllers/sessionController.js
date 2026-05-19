const { sessionId } = require('../config/runtime');

function getSession(req, res) {
  res.json({ id: sessionId });
}

module.exports = { getSession };
