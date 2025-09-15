const express = require('express')
const { createEvent, getEvents, registerUser, getRegistrations } = require('../controllers/eventControllers')

const router  = express.Router()

router.post('/', createEvent)
router.get('/', getEvents)
router.post('/:id/register', registerUser)
router.get('/:id/registrations', getRegistrations)

module.exports = router