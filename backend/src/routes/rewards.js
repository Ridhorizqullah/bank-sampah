const express = require('express');
const { listRewards, getReward } = require('../controllers/rewardController');
const { authenticate } = require('../middlewares/auth');

const router = express.Router();

router.get('/', authenticate, listRewards);
router.get('/:id', authenticate, getReward);

module.exports = router;
