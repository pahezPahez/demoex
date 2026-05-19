const router = require('express').Router();
const sessionController = require('../controllers/sessionController');

router.get('/session', sessionController.getSession);

module.exports = router;
