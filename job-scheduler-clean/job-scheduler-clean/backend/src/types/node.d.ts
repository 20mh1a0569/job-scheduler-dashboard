// Mock Node.js global types
declare global {
  var process: {
    env: { [key: string]: string | undefined };
    cwd(): string;
    exit(code?: number): never;
  };
  var setTimeout: (callback: () => void, delay: number) => NodeJS.Timeout;
  var clearTimeout: (timeoutId: NodeJS.Timeout) => void;
  var console: {
    log: (...args: any[]) => void;
    error: (...args: any[]) => void;
    warn: (...args: any[]) => void;
    info: (...args: any[]) => void;
  };
}

declare namespace NodeJS {
  interface Timeout {}
}

// Error constructor extension for Node.js
interface ErrorConstructor {
  captureStackTrace?: (targetObject: any, constructorOpt?: any) => void;
}

// Extend global Error constructor
declare var Error: ErrorConstructor;

export {};