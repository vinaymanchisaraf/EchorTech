const express = require('express');
const router = express.Router();
router.post('/transform', (req, res) => {
  try {
    const { sentence } = req.body;
    if (!sentence || typeof sentence !== 'string') {
      return res.status(400).json({
        error: 'Invalid input. Please provide a "sentence" field with a string value.'
      });
    }
    const words = sentence.trim().split(/\s+/);
    const word_count = words.length;
    const unique_words = [...new Set(words.map(word => word.toLowerCase()))];
    const reversed_sentence = [...words].reverse().join(' ');
    res.json({
      word_count,
      unique_words,
      reversed_sentence
    });

  } catch (error) {
    console.error('Error in transform endpoint:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;