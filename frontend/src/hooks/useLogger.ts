import { useCallback } from 'react';
import { logger } from '@/utils/logger';

/**
 * 日志 Hook
 * 提供统一的日志记录功能
 */
export function useLogger(context?: string) {
  const logDebug = useCallback(
    (message: string, ...args: any[]) => {
      logger.debug(`[${context || 'Component'}] ${message}`, ...args);
    },
    [context]
  );

  const logInfo = useCallback(
    (message: string, ...args: any[]) => {
      logger.info(`[${context || 'Component'}] ${message}`, ...args);
    },
    [context]
  );

  const logWarn = useCallback(
    (message: string, ...args: any[]) => {
      logger.warn(`[${context || 'Component'}] ${message}`, ...args);
    },
    [context]
  );

  const logError = useCallback(
    (message: string, error?: Error | any, ...args: any[]) => {
      logger.error(`[${context || 'Component'}] ${message}`, error, ...args);
    },
    [context]
  );

  return {
    logDebug,
    logInfo,
    logWarn,
    logError,
  };
}
