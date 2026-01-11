export interface Job {
  id: number;
  taskName: string;
  payload: string; // JSON string
  priority: Priority;
  status: Status;
  createdAt: Date | string;
  updatedAt: Date | string;
  completedAt?: Date | string;
}

export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export enum Status {
  PENDING = 'PENDING',
  RUNNING = 'RUNNING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

export interface CreateJobRequest {
  taskName: string;
  payload: object;
  priority: Priority;
}

export interface JobFilters {
  status?: Status;
  priority?: Priority;
  page?: number;
  limit?: number;
}

export interface WebhookPayload {
  jobId: number;
  taskName: string;
  priority: Priority;
  payload: object;
  completedAt: Date;
}