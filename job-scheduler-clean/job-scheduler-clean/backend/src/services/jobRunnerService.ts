import { JobService } from './jobService';
import { WebhookService } from './webhookService';
import { logger } from '../utils/logger';
import { Status } from '../utils/types';
import { AppError } from '../middleware/errorHandler';

export class JobRunnerService {
  static async runJob(jobId: number): Promise<{ message: string; jobId: number }> {
    try {
      // Get the job
      const job = await JobService.getJobById(jobId);
      
      if (!job) {
        throw new AppError('Job not found', 404);
      }

      // Check if job is in a valid state to run
      if (job.status !== Status.PENDING) {
        throw new AppError(`Cannot run job with status: ${job.status}`, 400);
      }

      logger.info(`Starting job execution: ${jobId} - ${job.taskName}`);

      // Update status to RUNNING
      await JobService.updateJobStatus(jobId, Status.RUNNING);

      // Start the background job processing
      this.processJobInBackground(jobId, job.taskName);

      return {
        message: 'Job started successfully',
        jobId
      };

    } catch (error) {
      if (error instanceof AppError) throw error;
      logger.error(`Error starting job ${jobId}:`, error);
      throw new AppError('Failed to start job', 500);
    }
  }

  private static async processJobInBackground(jobId: number, taskName: string): Promise<void> {
    try {
      logger.info(`Processing job ${jobId} in background...`);

      // Simulate job processing (3 seconds as per requirements)
      await this.simulateJobProcessing();

      // Update status to COMPLETED
      const completedJob = await JobService.updateJobStatus(
        jobId, 
        Status.COMPLETED, 
        new Date()
      );

      logger.info(`Job ${jobId} completed successfully`);

      // Send webhook notification
      await WebhookService.sendJobCompletionWebhook(completedJob);

    } catch (error) {
      logger.error(`Job ${jobId} failed during processing:`, error);
      
      try {
        // Update status to FAILED
        await JobService.updateJobStatus(jobId, Status.FAILED);
      } catch (statusUpdateError) {
        logger.error(`Failed to update job ${jobId} status to FAILED:`, statusUpdateError);
      }
    }
  }

  private static async simulateJobProcessing(): Promise<void> {
    // Simulate processing time (3 seconds as required)
    return new Promise(resolve => {
      setTimeout(resolve, 3000);
    });
  }

  // Method to simulate different types of job processing
  static async simulateSpecificJobType(jobId: number, taskType: string): Promise<void> {
    try {
      logger.info(`Simulating ${taskType} for job ${jobId}`);

      switch (taskType.toLowerCase()) {
        case 'email':
          await this.simulateEmailSending();
          break;
        case 'report':
          await this.simulateReportGeneration();
          break;
        case 'sync':
          await this.simulateDataSync();
          break;
        default:
          await this.simulateJobProcessing();
      }

      logger.info(`${taskType} simulation completed for job ${jobId}`);
    } catch (error) {
      logger.error(`Error in ${taskType} simulation for job ${jobId}:`, error);
      throw error;
    }
  }

  private static async simulateEmailSending(): Promise<void> {
    // Simulate email sending with variable delay
    const delay = Math.random() * 2000 + 2000; // 2-4 seconds
    return new Promise(resolve => setTimeout(resolve, delay));
  }

  private static async simulateReportGeneration(): Promise<void> {
    // Simulate report generation with longer delay
    const delay = Math.random() * 3000 + 3000; // 3-6 seconds
    return new Promise(resolve => setTimeout(resolve, delay));
  }

  private static async simulateDataSync(): Promise<void> {
    // Simulate data synchronization
    const delay = Math.random() * 1500 + 1500; // 1.5-3 seconds
    return new Promise(resolve => setTimeout(resolve, delay));
  }
}