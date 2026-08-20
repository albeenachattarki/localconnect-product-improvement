const express = require('express');
const { getEvents, createEvent, getRecommendations, createRecommendation } = require('../controllers/community');

const router = express.Router();
router.get('/events', getEvents);
router.post('/events', createEvent);
router.get('/recommendations', getRecommendations);
router.post('/recommendations', createRecommendation);

module.exports = router;
