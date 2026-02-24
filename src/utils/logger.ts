type LogLevel = 'info' | 'warn' | 'error' | 'success';

const icons: Record<LogLevel, string> = {
    info: 'ℹ️',
    warn: '⚠️',
    error: '❌',
    success: '✅',
};

const logger = {
    info: (msg: string, ...args: any[]) =>
        console.log(`${icons.info}  [INFO] ${msg}`, ...args),

    warn: (msg: string, ...args: any[]) =>
        console.warn(`${icons.warn}  [WARN] ${msg}`, ...args),

    error: (msg: string, ...args: any[]) =>
        console.error(`${icons.error} [ERROR] ${msg}`, ...args),

    success: (msg: string, ...args: any[]) =>
        console.log(`${icons.success} [SUCCESS] ${msg}`, ...args),
};

export default logger;