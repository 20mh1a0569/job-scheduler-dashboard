// Mock React types
declare global {
  var process: {
    env: { [key: string]: string | undefined };
  };
  var fetch: (input: string, init?: any) => Promise<any>;
}

// Module declarations for local components and types
declare module '../types/job' {
  export interface Job {
    id: string;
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
}

declare module './job-table' {
  export function JobTable(props: any): any;
}

declare module 'react' {
  interface ReactElement {
    type: any;
    props: any;
    key: string | number | null;
  }

  interface Component<P = {}, S = {}> {
    props: P;
    state: S;
  }

  interface FunctionComponent<P = {}> {
    (props: P): ReactElement | null;
    displayName?: string;
  }

  interface ForwardRefRenderFunction<T, P = {}> {
    (props: P, ref: React.Ref<T>): ReactElement | null;
  }

  interface RefObject<T> {
    readonly current: T | null;
  }

  type Ref<T> = RefObject<T> | ((instance: T | null) => void) | null;

  interface HTMLAttributes<T> {
    className?: string;
    onClick?: (event: any) => void;
    children?: React.ReactNode;
    [key: string]: any;
  }

  interface ButtonHTMLAttributes<T> extends HTMLAttributes<T> {
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
  }

  interface InputHTMLAttributes<T> extends HTMLAttributes<T> {
    value?: string;
    onChange?: (event: any) => void;
    placeholder?: string;
    required?: boolean;
  }

  interface TextareaHTMLAttributes<T> extends HTMLAttributes<T> {
    value?: string;
    onChange?: (event: any) => void;
    placeholder?: string;
    required?: boolean;
    rows?: number;
  }

  interface FormHTMLAttributes<T> extends HTMLAttributes<T> {
    onSubmit?: (event: any) => void;
  }

  interface LabelHTMLAttributes<T> extends HTMLAttributes<T> {
    htmlFor?: string;
  }

  interface TableHTMLAttributes<T> extends HTMLAttributes<T> {}
  interface TdHTMLAttributes<T> extends HTMLAttributes<T> {
    colSpan?: number;
  }
  interface ThHTMLAttributes<T> extends HTMLAttributes<T> {}

  type ReactNode = ReactElement | string | number | boolean | null | undefined | ReactNode[];

  function forwardRef<T, P = {}>(
    render: ForwardRefRenderFunction<T, P>
  ): FunctionComponent<P>;

  function useState<S>(initialState: S): [S, (newState: S | ((prev: S) => S)) => void];
  function useEffect(effect: () => void | (() => void), deps?: any[]): void;

  namespace JSX {
    interface IntrinsicElements {
      div: HTMLAttributes<HTMLDivElement>;
      button: ButtonHTMLAttributes<HTMLButtonElement>;
      input: InputHTMLAttributes<HTMLInputElement>;
      textarea: TextareaHTMLAttributes<HTMLTextAreaElement>;
      form: FormHTMLAttributes<HTMLFormElement>;
      label: LabelHTMLAttributes<HTMLLabelElement>;
      h1: HTMLAttributes<HTMLHeadingElement>;
      h2: HTMLAttributes<HTMLHeadingElement>;
      h3: HTMLAttributes<HTMLHeadingElement>;
      p: HTMLAttributes<HTMLParagraphElement>;
      span: HTMLAttributes<HTMLSpanElement>;
      table: TableHTMLAttributes<HTMLTableElement>;
      thead: HTMLAttributes<HTMLTableSectionElement>;
      tbody: HTMLAttributes<HTMLTableSectionElement>;
      tfoot: HTMLAttributes<HTMLTableSectionElement>;
      tr: HTMLAttributes<HTMLTableRowElement>;
      th: ThHTMLAttributes<HTMLTableCellElement>;
      td: TdHTMLAttributes<HTMLTableCellElement>;
      caption: HTMLAttributes<HTMLTableCaptionElement>;
      select: HTMLAttributes<HTMLSelectElement>;
      option: HTMLAttributes<HTMLOptionElement>;
      pre: HTMLAttributes<HTMLPreElement>;
    }
  }

  interface ElementRef<T> {
    current: T | null;
  }

  type ComponentPropsWithoutRef<T> = any;
}

declare module 'react-dom' {
  export function render(element: any, container: any): void;
}

// Mock Next.js types
declare module 'next' {
  export interface Metadata {
    title?: string;
    description?: string;
  }
}

declare module 'next/font/google' {
  export function Inter(options: any): any;
}

// Mock Radix UI types
declare module '@radix-ui/react-slot' {
  export const Slot: any;
}

// Mock utility types
declare module 'class-variance-authority' {
  export function cva(...args: any[]): any;
  export interface VariantProps<T> {}
}

declare module 'clsx' {
  export function clsx(...args: any[]): string;
  export type ClassValue = any;
}

declare module 'tailwind-merge' {
  export function twMerge(...args: any[]): string;
}

// UI component types with proper className support
declare global {
  interface BadgeProps {
    className?: string;
    variant?: string;
    children?: any;
  }
  
  interface ButtonProps {
    className?: string;
    variant?: string;
    size?: string;
    disabled?: boolean;
    onClick?: any;
    children?: any;
  }

  interface CardProps {
    className?: string;
    children?: any;
  }
}

declare module 'lucide-react' {
  export const RefreshCw: any;
  export const Play: any;
  export const Eye: any;
}

declare module 'date-fns' {
  export function format(date: Date, formatStr: string): string;
}