import { Request, Response } from 'express'

import { ErrorData, RichError } from '../types/middlewares'

export const errorMw = (err: RichError, __: Request, res: Response): void => {
  if (res.headersSent) {
    return
  }
  const data: ErrorData = {
    code: err.code || 'SERVICE_UNAVAILABLE',
    message: err.message || 'Service unavailable',
  }
  if (err.orig?.errors) {
    data.errors = err.orig.errors
  } else if (err.orig) {
    data.errors = [err.orig.toString()]
  }
  if (err.extra) {
    Object.assign(data, err.extra)
  }
  const statusCode = err.statusCode || 500
  res.status(statusCode)
  res.json(data)
}
