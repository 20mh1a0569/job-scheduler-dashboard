import express from 'express';
import { JobService } from '../services/jobService';
import { JobRunnerService } from '../services/jobRunnerService';
import { asyncHandler } from '../middleware/errorHandler';
import { CreateJobRequest, JobFilters, Status, Priority } from '../utils/types';
import { logger } from '../utils/logger';

export const createJob = asyncHandler(async (req: any, res: any) => {
  const { taskName, payload, priority }: CreateJobRequest = req.body;
  
  const job = await JobService.createJob({
    taskName,
    payload,
    priority: priority || Priority.MEDIUM
  });

  res.status(201).json({
    success: true,
    data: {
      ...job,
      payload: JSON.parse(job.payload)
    }
  });
});

export const getJobs = asyncHandler(async (req: any, res: any) => {
  const filters: JobFilters = {
    status: req.query.status as Status,
    priority: req.query.priority as Priority,
    page: req.query.page ? parseInt(req.query.page as string) : undefined,
    limit: req.query.limit ? parseInt(req.query.limit as string) : undefined
  };

  const result = await JobService.getJobs(filters);
  
  // Parse payload JSON for each job
  const jobs = result.jobs.map((job: any) => ({
    ...job,
    payload: JSON.parse(job.payload)
  }));

  res.json({
    success: true,
    data: {
      jobs,
      pagination: result.pagination
    }
  });
});

export const getJobById = asyncHandler(async (req: any, res: any) => {
  const jobId = parseInt(req.params.id);
  
  const job = await JobService.getJobById(jobId);
  
  res.json({
    success: true,
    data: {
      ...job,
      payload: JSON.parse(job!.payload)
    }
  });
});

export const runJob = asyncHandler(async (req: any, res: any) => {
  const jobId = parseInt(req.params.id);
  
  const result = await JobRunnerService.runJob(jobId);
  
  res.json({
    success: true,
    data: result
  });
});

export const deleteJob = asyncHandler(async (req: any, res: any) => {
  const jobId = parseInt(req.params.id);
  
  await JobService.deleteJob(jobId);
  
  res.json({
    success: true,
    message: 'Job deleted successfully'
  });
});

export const getJobStats = asyncHandler(async (req: any, res: any) => {
  const stats = await JobService.getJobStats();
  
  res.json({
    success: true,
    data: stats
  });
});