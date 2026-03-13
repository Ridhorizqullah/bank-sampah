const express = require('express');
const { getCategories, createDeposit, getUserDeposits } = require('../controllers/wasteController');
const { authenticate } = require('../middlewares/auth');
const { adminOnly } = require('../middlewares/adminOnly');

const router = express.Router();

router.get('/categories', authenticate, getCategories);
router.post('/deposit', authenticate, adminOnly, createDeposit);
router.get('/deposits', authenticate, getUserDeposits);

module.exports = router;
