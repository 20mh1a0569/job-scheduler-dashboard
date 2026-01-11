import express from 'express';
import { WebhookService } from '../services/webhookService';
import { asyncHandler } from '../middleware/errorHandler';
import { logger } from '../utils/logger';

export const testWebhook = asyncHandler(async (req: any, res: any) => {
  const testData = req.body || { message: 'Test webhook from Job Scheduler API' };
  
  const result = await WebhookService.sendTestWebhook(testData);
  
  if (result.success) {
    res.json({
      success: true,
      message: 'Test webhook sent successfully',
      data: result.response
    });
  } else {
    res.status(500).json({
      success: false,
      message: 'Failed to send test webhook',
      error: result.error
    });
  }
});

// Local webhook receiver for testing (optional)
export const receiveWebhook = asyncHandler(async (req: any, res: any) => {
  const webhookData = req.body;
  
  logger.info('Received webhook:', {
    headers: req.headers,
    body: webhookData,
    timestamp: new Date().toISOString()
  });
  
  res.json({
    success: true,
    message: 'Webhook received successfully',
    receivedAt: new Date().toISOString(),
    data: webhookData
  });
});