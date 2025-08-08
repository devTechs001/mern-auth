// eslint-disable-next-line no-undef
const express = require('express');
const router = express.Router();
// eslint-disable-next-line no-undef
const { register, login } = require("../controllers/authController");

router.post('/register', register);
router.post('/login', login);

// eslint-disable-next-line no-undef
module.exports = router;
