const router = require('express').Router();

router.use(require('./sessionRoutes'));
router.use(require('./authRoutes'));
router.use(require('./roomRoutes'));
router.use(require('./requestRoutes'));
router.use(require('./reviewRoutes'));
router.use(require('./adminRoutes'));

module.exports = router;
