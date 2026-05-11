// 通用类型定义

export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}

export interface PaginationParams {
  current: number;
  pageSize: number;
  total?: number;
}

export interface PaginationResponse<T> {
  list: T[];
  total: number;
  current: number;
  pageSize: number;
}

// 日志级别
export enum LogLevel {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

// 错误类型
export interface AppError {
  code: string;
  message: string;
  details?: unknown;
}
