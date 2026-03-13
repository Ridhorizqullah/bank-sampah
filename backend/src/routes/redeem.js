const express = require('express');
const { createRedeem, getRedeemHistory, getPointTransactions } = require('../controllers/redeemController');
const { authenticate } = require('../middlewares/auth');

const router = express.Router();

router.post('/', authenticate, createRedeem);
router.get('/history', authenticate, getRedeemHistory);
router.get('/points', authenticate, getPointTransactions);

module.exports = router;
