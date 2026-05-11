import { logger } from './logger';
import { AppError } from '@/types';

/**
 * 统一错误处理函数
 */
export function handleError(error: unknown, context?: string): AppError {
  const contextMsg = context ? `[${context}]` : '';

  if (error instanceof Error) {
    logger.error(`${contextMsg} Error occurred:`, error);
    return {
      code: 'UNKNOWN_ERROR',
      message: error.message || '未知错误',
      details: error.stack,
    };
  }

  if (typeof error === 'string') {
    logger.error(`${contextMsg} Error:`, error);
    return {
      code: 'STRING_ERROR',
      message: error,
    };
  }

  if (error && typeof error === 'object' && 'message' in error) {
    const err = error as { message: string; code?: string };
    logger.error(`${contextMsg} Error:`, err);
    return {
      code: err.code || 'OBJECT_ERROR',
      message: err.message || '未知错误',
      details: error,
    };
  }

  logger.error(`${contextMsg} Unknown error type:`, error);
  return {
    code: 'UNKNOWN_ERROR',
    message: '发生未知错误',
    details: error,
  };
}

/**
 * 异步错误处理包装器
 */
export function asyncErrorHandler<
  T extends (...args: unknown[]) => Promise<unknown>,
>(fn: T): T {
  return (async (...args: Parameters<T>) => {
    try {
      return await fn(...args);
    } catch (error) {
      const appError = handleError(error, fn.name);
      throw appError;
    }
  }) as T;
}
