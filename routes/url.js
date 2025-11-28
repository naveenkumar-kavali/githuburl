const express = require('express');
const { handleGenerateShortURL, handleGetAnalytics } = require('../controllers/url');
const URL = require('../models/url'); // ✅ Add this

const router = express.Router();

router.post('/', handleGenerateShortURL);
router.get('/analytics/:shortID', handleGetAnalytics);


// ✅ New route: Get all URLs
router.get('/all', async (req, res) => {
  try {
    const urls = await URL.find({});
    res.json(urls);
  } catch (err) {
    console.error("Error fetching URLs:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
