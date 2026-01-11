import express from 'express';
import { testWebhook, receiveWebhook } from '../controllers/webhookController';

const router = express.Router();

// Test webhook endpoint
router.post('/test', testWebhook);

// Local webhook receiver for testing
router.post('/receive', receiveWebhook);

export default router;