const router = require('express').Router();
const adminController = require('../controllers/adminController');

router.get('/admin/requests', adminController.getRequests);
router.patch('/admin/requests/:id', adminController.changeStatus);
router.delete('/admin/requests/:id', adminController.deleteRequest);

module.exports = router;
