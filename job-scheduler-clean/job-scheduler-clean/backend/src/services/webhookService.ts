import axios from 'axios';
import { logger } from '../utils/logger';
import { WebhookPayload, Job } from '../utils/types';
import { AppError } from '../middleware/errorHandler';

export class WebhookService {
  private static getWebhookUrl(): string {
    const baseUrl = process.env.WEBHOOK_BASE_URL || 'https://webhook.site';
    const webhookId = process.env.WEBHOOK_ID;
    
    if (!webhookId) {
      throw new AppError('WEBHOOK_ID not configured', 500);
    }
    
    return `${baseUrl}/${webhookId}`;
  }

  static async sendJobCompletionWebhook(job: Job): Promise<void> {
    try {
      const webhookUrl = this.getWebhookUrl();
      
      const payload: WebhookPayload = {
        jobId: job.id,
        taskName: job.taskName,
        priority: job.priority,
        payload: JSON.parse(job.payload),
        completedAt: new Date(job.completedAt || Date.now())
      };

      logger.info(`Sending webhook for job ${job.id} to ${webhookUrl}`);

      const response = await axios.post(webhookUrl, payload, {
        timeout: 10000,
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'Job-Scheduler-Webhook/1.0'
        }
      });

      logger.info(`Webhook sent successfully for job ${job.id}`, {
        status: response.status,
        statusText: response.statusText
      });

    } catch (error: any) {
      logger.error(`Failed to send webhook for job ${job.id}:`, error);
      
      if (axios.isAxiosError(error)) {
        logger.error('Webhook error details:', {
          message: error.message,
          code: error.code,
          status: error.response?.status,
          statusText: error.response?.statusText,
          data: error.response?.data
        });
      }
      
      // Don't throw the error to prevent job status update failure
      // Webhook failure shouldn't affect job completion
    }
  }

  static async sendTestWebhook(data: any): Promise<{ success: boolean; response?: any; error?: string }> {
    try {
      const webhookUrl = this.getWebhookUrl();
      
      const testPayload = {
        test: true,
        timestamp: new Date().toISOString(),
        data
      };

      logger.info(`Sending test webhook to ${webhookUrl}`);

      const response = await axios.post(webhookUrl, testPayload, {
        timeout: 10000,
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'Job-Scheduler-Test-Webhook/1.0'
        }
      });

      logger.info('Test webhook sent successfully', {
        status: response.status,
        statusText: response.statusText
      });

      return {
        success: true,
        response: {
          status: response.status,
          statusText: response.statusText,
          data: response.data
        }
      };

    } catch (error: any) {
      logger.error('Test webhook failed:', error);
      
      let errorMessage = 'Unknown error';
      if (axios.isAxiosError(error)) {
        errorMessage = error.message;
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }

      return {
        success: false,
        error: errorMessage
      };
    }
  }
}