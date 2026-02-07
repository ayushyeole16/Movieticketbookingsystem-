const express = require('express')
const router = express.Router()
const { getAllUsers } = require('../Controllers/user.controller')
const { protect, adminOnly } = require('../middleware/auth.middleware')

router.get('/', protect, adminOnly, getAllUsers)

module.exports = router
