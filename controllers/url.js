const { nanoid } = require('nanoid');
const URL = require("../models/url");

async function handleGenerateShortURL(req, res) {
  const body = req.body;
  if (!body.url) return res.status(400).json({ error: 'url is required' });

  const shortID = nanoid(8);
  await URL.create({
    shortID,
    redirectURL: body.url,
    visithistory: []
  });

  return res.json({ id: shortID });
}

async function handleGetAnalytics(req, res) {
  const shortID = req.params.shortID; // match the parameter name
  try {
    const result = await URL.findOne({ shortID }); // match schema field name
    if (!result) return res.status(404).json({ error: "Short URL not found" });

    return res.json({
      totalClicks: result.visithistory.length,
      analytics: result.visithistory,
    });
  } catch (err) {
    console.error("Error fetching analytics:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

module.exports = {
  handleGenerateShortURL,
  handleGetAnalytics
};
