const express = require('express');
const router = express.Router();
const { battle } = require('../controllers/battleController');

router.post('/', battle);

module.exports = router;