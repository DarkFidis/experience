import { HttpError } from './http-error'
import { ErrorCode, ErrorStatusCode } from './http-error-codes'

export class NotFoundError extends HttpError {
  public static defaultMessage = 'Resource not found'
  constructor(
    message: string | Error = NotFoundError.defaultMessage,
    orig?: Error,
    extra?: unknown,
  ) {
    super(ErrorCode.NOT_FOUND, ErrorStatusCode.NOT_FOUND, message, orig, extra)
  }
}
