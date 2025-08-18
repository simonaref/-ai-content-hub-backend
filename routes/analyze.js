import express from 'express';
import { analyzeText, generateImage } from '../services/aiAgent.js';

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const { text } = req.body;
        
        if (!text || !text.trim()) {
            return res.status(400).json({ 
                success: false, 
                message: 'Text is required' 
            });
        }

        const analysis = await analyzeText(text);
        const imageUrl = await generateImage(analysis.message);
        
        res.json({ 
            success: true, 
            analysis, 
            imageUrl 
        });
    } catch (error) {
        console.error('Analysis error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Analysis failed. Please try again.' 
        });
    }
});

export default router;
