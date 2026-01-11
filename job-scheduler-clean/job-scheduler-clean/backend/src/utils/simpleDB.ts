export interface Job {
  id: number;
  taskName: string;
  payload: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

class SimpleDB {
  private data: { jobs: Job[]; nextId: number } = { jobs: [], nextId: 1 };

  constructor() {
    // Simple in-memory storage - no file operations
  }

  async createJob(jobData: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>): Promise<Job> {
    const now = new Date().toISOString();
    const job: Job = {
      id: this.data.nextId++,
      ...jobData,
      createdAt: now,
      updatedAt: now
    };

    this.data.jobs.push(job);
    console.log(`Job created: ${job.id} - ${job.taskName}`);
    return job;
  }

  async getJobs(filters: {
    status?: string;
    priority?: string;
    page?: number;
    limit?: number;
  } = {}): Promise<{ jobs: Job[]; total: number }> {
    let filtered = [...this.data.jobs];

    if (filters.status) {
      filtered = filtered.filter(job => job.status === filters.status);
    }
    if (filters.priority) {
      filtered = filtered.filter(job => job.priority === filters.priority);
    }

    // Sort by priority and creation date
    const priorityOrder = { HIGH: 3, MEDIUM: 2, LOW: 1 };
    filtered.sort((a, b) => {
      const priorityDiff = (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0);
      if (priorityDiff !== 0) return priorityDiff;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    return {
      jobs: filtered.slice(startIndex, endIndex),
      total: filtered.length
    };
  }

  async getJobById(id: number): Promise<Job | null> {
    return this.data.jobs.find(job => job.id === id) || null;
  }

  async updateJob(id: number, updates: Partial<Job>): Promise<Job | null> {
    const jobIndex = this.data.jobs.findIndex(job => job.id === id);
    if (jobIndex === -1) return null;

    const updatedJob = {
      ...this.data.jobs[jobIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    this.data.jobs[jobIndex] = updatedJob;
    return updatedJob;
  }

  async deleteJob(id: number): Promise<boolean> {
    const initialLength = this.data.jobs.length;
    this.data.jobs = this.data.jobs.filter(job => job.id !== id);
    const deleted = this.data.jobs.length < initialLength;
    return deleted;
  }

  async getStats() {
    const stats = {
      total: this.data.jobs.length,
      pending: 0,
      running: 0,
      completed: 0,
      failed: 0
    };

    this.data.jobs.forEach(job => {
      switch (job.status) {
        case 'PENDING':
          stats.pending++;
          break;
        case 'RUNNING':
          stats.running++;
          break;
        case 'COMPLETED':
          stats.completed++;
          break;
        case 'FAILED':
          stats.failed++;
          break;
      }
    });

    return stats;
  }
}

export const simpleDB = new SimpleDB();