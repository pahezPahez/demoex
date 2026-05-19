const router = require('express').Router();
const requestController = require('../controllers/requestController');

router.post('/requests', requestController.createRequest);
router.get('/users/:id/requests', requestController.getUserRequests);
router.delete('/users/:userId/requests/:requestId', requestController.deleteUserRequest);

module.exports = router;
