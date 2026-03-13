const express = require('express');
const {
    getStats,
    createCategory,
    updateCategory,
    deleteCategory,
    createReward,
    updateReward,
    deleteReward,
    getAllRewards,
    getAllDeposits,
    getAllRedeems,
    updateRedeemStatus,
    getAllUsers,
} = require('../controllers/adminController');
const { authenticate } = require('../middlewares/auth');
const { adminOnly } = require('../middlewares/adminOnly');

const router = express.Router();

// All admin routes require authentication + admin role
router.use(authenticate, adminOnly);

router.get('/stats', getStats);

// Users
router.get('/users', getAllUsers);

// Waste Categories
router.post('/categories', createCategory);
router.put('/categories/:id', updateCategory);
router.delete('/categories/:id', deleteCategory);

// Rewards
router.get('/rewards', getAllRewards);
router.post('/rewards', createReward);
router.put('/rewards/:id', updateReward);
router.delete('/rewards/:id', deleteReward);

// Deposits
router.get('/deposits', getAllDeposits);

// Redeems
router.get('/redeems', getAllRedeems);
router.put('/redeems/:id', updateRedeemStatus);

module.exports = router;
