export interface Job {
  id: number;
  taskName: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
  payload: any;
  createdAt: string;
  completedAt?: string;
  result?: any;
  error?: string;
}

export interface JobStats {
  total: number;
  pending: number;
  running: number;
  completed: number;
  failed: number;
}

export interface CreateJobRequest {
  taskName: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  payload: any;
}