import { config, createLogger, format, Logger, transports } from 'winston'

export interface LoggerOptions {
  level?: string
  json?: boolean
  appName?: string
}

export function createAppLogger(options: LoggerOptions = {}): Logger {
  const isJSONLogEnabled = options.json ?? process.env.JSON_LOG === 'true'
  const appName = options.appName ?? process.env.APP_NAME ?? 'experience'

  const globalFormat = format.combine(
    format.timestamp({ format: 'YYYY-MM-DDTHH:mm:ss.SSSZZ' }),
    format.splat(),
  )

  const jsonFormat = format.combine(
    globalFormat,
    format.json(),
    format.printf((info) => {
      info.app_datetime = info.timestamp
      info.severity_label = info.level
      info.app_message = info.message
      info.app_name = appName
      const keysToRemove = ['timestamp', 'level', 'message']
      keysToRemove.forEach((key) => delete info[key])
      return JSON.stringify(info)
    }),
  )

  const consoleFormat = format.combine(
    globalFormat,
    format.colorize({ level: true }),
    format.label({ label: appName }),
    format.printf(
      (info) => `[${info.timestamp}] [${info.level}] [${info.label}] - ${info.message}`,
    ),
  )

  return createLogger({
    format: isJSONLogEnabled ? jsonFormat : consoleFormat,
    level: options.level ?? process.env.LOG_LEVEL ?? 'info',
    levels: config.syslog.levels,
    transports: [
      new transports.Console(
        process.env.NODE_ENV === 'production'
          ? { stderrLevels: ['error', 'fatal', 'warn'] }
          : undefined,
      ),
    ],
  })
}
