import { logger } from '../utils/logger';
import { 
  CreateJobRequest, 
  JobFilters, 
  Status, 
  Priority, 
  Job 
} from '../utils/types';
import { AppError } from '../middleware/errorHandler';
import { simpleDB } from '../utils/simpleDB';

export class JobService {
  static async createJob(jobData: CreateJobRequest): Promise<Job> {
    try {
      const job = await simpleDB.createJob({
        taskName: jobData.taskName,
        payload: JSON.stringify(jobData.payload),
        priority: jobData.priority,
        status: Status.PENDING
      });

      return {
        ...job,
        payload: JSON.stringify(jobData.payload)
      } as Job;
    } catch (error) {
      logger.error('Error creating job:', error);
      throw new AppError('Failed to create job', 500);
    }
  }

  static async getJobs(filters: JobFilters = {}) {
    try {
      const { status, priority, page = 1, limit = 10 } = filters;

      const result = await simpleDB.getJobs({
        status,
        priority,
        page,
        limit
      });

      return {
        jobs: result.jobs.map((job: any) => ({
          ...job,
          payload: job.payload
        })),
        pagination: {
          page,
          limit,
          total: result.total,
          totalPages: Math.ceil(result.total / limit)
        }
      };
    } catch (error) {
      logger.error('Error fetching jobs:', error);
      throw new AppError('Failed to fetch jobs', 500);
    }
  }

  static async getJobById(id: number): Promise<Job | null> {
    try {
      const job = await simpleDB.getJobById(id);

      if (!job) {
        throw new AppError('Job not found', 404);
      }

      return {
        ...job,
        payload: job.payload
      } as Job;
    } catch (error) {
      if (error instanceof AppError) throw error;
      logger.error('Error fetching job:', error);
      throw new AppError('Failed to fetch job', 500);
    }
  }

  static async updateJobStatus(id: number, status: Status, completedAt?: Date): Promise<Job> {
    try {
      const updates: any = {
        status,
        updatedAt: new Date().toISOString()
      };

      if (completedAt) {
        updates.completedAt = completedAt.toISOString();
      }

      const job = await simpleDB.updateJob(id, updates);

      if (!job) {
        throw new AppError('Job not found', 404);
      }

      logger.info(`Job ${id} status updated to ${status}`);
      
      return {
        ...job,
        payload: job.payload
      } as Job;
    } catch (error: any) {
      if (error instanceof AppError) throw error;
      logger.error('Error updating job status:', error);
      throw new AppError('Failed to update job status', 500);
    }
  }

  static async deleteJob(id: number): Promise<void> {
    try {
      const deleted = await simpleDB.deleteJob(id);
      
      if (!deleted) {
        throw new AppError('Job not found', 404);
      }
      
      logger.info(`Job ${id} deleted`);
    } catch (error: any) {
      if (error instanceof AppError) throw error;
      logger.error('Error deleting job:', error);
      throw new AppError('Failed to delete job', 500);
    }
  }

  static async getJobStats() {
    try {
      const stats = await simpleDB.getStats();
      return stats;
    } catch (error) {
      logger.error('Error fetching job stats:', error);
      throw new AppError('Failed to fetch job statistics', 500);
    }
  }
}