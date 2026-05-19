const sessionId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;

module.exports = { sessionId };
