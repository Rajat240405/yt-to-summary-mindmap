import express from 'express';
import { analyzeVideo, processChat } from '../controllers/analyzeController.js';

const router = express.Router();

// POST /api/analyze - Full video analysis
router.post('/', async (req, res) => {
  try {
    const { videoUrl } = req.body;

    if (!videoUrl || videoUrl.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'YouTube URL is required',
      });
    }

    const result = await analyzeVideo(videoUrl);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// POST /api/analyze/chat - Chat with transcript
router.post('/chat', async (req, res) => {
  try {
    const { question, embeddedChunks } = req.body;

    if (!question || question.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Question is required',
      });
    }

    if (!embeddedChunks || embeddedChunks.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No embedded chunks provided',
      });
    }

    const result = await processChat(question, embeddedChunks);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

export default router;
