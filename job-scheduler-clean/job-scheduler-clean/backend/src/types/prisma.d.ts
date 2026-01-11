// Mock Prisma types
declare module '@prisma/client' {
  export interface Job {
    id: number;
    taskName: string;
    payload: string;
    priority: 'LOW' | 'MEDIUM' | 'HIGH';
    status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
    createdAt: Date;
    updatedAt: Date;
    completedAt?: Date;
  }

  export namespace Prisma {
    export interface JobWhereInput {
      status?: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
      priority?: 'LOW' | 'MEDIUM' | 'HIGH';
    }

    export interface JobUpdateInput {
      status?: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
      updatedAt?: Date;
      completedAt?: Date;
    }

    export class PrismaClientKnownRequestError extends Error {
      code: string;
      constructor(message: string, code: string) {
        super(message);
        this.code = code;
      }
    }
  }

  export class PrismaClient {
    job: {
      create(args: { data: any }): Promise<Job>;
      findMany(args?: any): Promise<Job[]>;
      findUnique(args: { where: { id: number } }): Promise<Job | null>;
      update(args: { where: { id: number }; data: any }): Promise<Job>;
      delete(args: { where: { id: number } }): Promise<Job>;
      count(args?: any): Promise<number>;
    };

    $connect(): Promise<void>;
    $disconnect(): Promise<void>;
  }
}