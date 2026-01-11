// Mock Express types
declare module 'express' {
  export interface Request {
    body: any;
    params: { [key: string]: string };
    query: { [key: string]: string | undefined };
    headers: { [key: string]: string | undefined };
    url: string;
    method: string;
  }

  export interface Response {
    status(code: number): Response;
    json(obj: any): Response;
    send(data?: any): Response;
    setHeader(name: string, value: string): Response;
  }

  export interface NextFunction {
    (error?: any): void;
  }

  export interface Application {
    use(...args: any[]): Application;
    get(path: string, ...handlers: any[]): Application;
    post(path: string, ...handlers: any[]): Application;
    put(path: string, ...handlers: any[]): Application;
    delete(path: string, ...handlers: any[]): Application;
    listen(port: number, callback?: () => void): any;
  }

  interface Express {
    (): Application;
    json(options?: any): any;
    urlencoded(options?: any): any;
    Request: Request;
    Response: Response;
  }

  const express: Express;
  export = express;
}

declare module 'cors' {
  function cors(options?: any): any;
  export = cors;
}

declare module 'helmet' {
  function helmet(options?: any): any;
  export = helmet;
}

declare module 'morgan' {
  function morgan(format: string): any;
  export = morgan;
}

declare module 'dotenv' {
  export function config(options?: any): any;
}

declare module 'express-rate-limit' {
  function rateLimit(options: any): any;
  export = rateLimit;
}

declare module 'express-validator' {
  export function body(field: string): any;
  export function param(field: string): any;
  export function query(field: string): any;
  export function validationResult(req: any): any;
}

declare module 'winston' {
  interface Logger {
    info(message: string, meta?: any): void;
    error(message: string, meta?: any): void;
    warn(message: string, meta?: any): void;
    debug(message: string, meta?: any): void;
  }

  interface Format {
    combine(...formats: any[]): any;
    timestamp(): any;
    errors(options: any): any;
    colorize(): any;
    printf(template: any): any;
  }

  interface Transports {
    Console: new (options?: any) => any;
    File: new (options: any) => any;
  }

  export const format: Format;
  export const transports: Transports;
  export function createLogger(options: any): Logger;
}

declare module 'axios' {
  interface AxiosResponse {
    data: any;
    status: number;
    statusText: string;
    headers: any;
  }

  interface AxiosError extends Error {
    code?: string;
    response?: AxiosResponse;
  }

  function axios(config: any): Promise<AxiosResponse>;
  namespace axios {
    function post(url: string, data?: any, config?: any): Promise<AxiosResponse>;
    function get(url: string, config?: any): Promise<AxiosResponse>;
    function isAxiosError(payload: any): payload is AxiosError;
  }

  export = axios;
}