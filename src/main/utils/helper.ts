import { AsyncIterator, Callback, Helperable } from '../types/helper'
import { RichError } from '../types/middlewares'

export const asCallback: Helperable['asCallback'] = (promise, cb) => {
  promise.then(
    (value) => {
      cb(null, value)
    },
    (err) => {
      cb(err)
    },
  )
}

export const eachAsync: <T>(array: T[], iterator: AsyncIterator<T, void>) => Promise<void> = async (
  array,
  iterator,
) =>
  await array.reduce<Promise<void>>(
    (p, item, index, ar) =>
      p.then(async () => {
        await iterator(item, index, ar)
      }),
    Promise.resolve(),
  )

export const fromCallback: Helperable['fromCallback'] = async <T>(
  fn: (cb: Callback<T>) => void,
): Promise<T> =>
  new Promise((resolve, reject) => {
    fn((err, value) => {
      if (err) {
        reject(err)
      } else {
        resolve(value as T)
      }
    })
  })

export const isArray = <T>(o: T | T[]): o is T[] =>
  o != null && typeof o === 'object' && typeof o['length'] === 'number'

export const isObject = <T>(o: T | T[]): o is T[] =>
  o != null && typeof o === 'object' && typeof o['length'] !== 'number'

export const mapAsync: <T, U>(array: T[], iterator: AsyncIterator<T, U>) => Promise<U[]> = (
  array,
  iterator,
) => Promise.all(array.map(iterator))

export const mapSeriesAsync: <T, U>(
  array: T[],
  iterator: AsyncIterator<T, U>,
) => Promise<U[]> = async <T, U>(array: T[], iterator) => {
  const result: U[] = []
  await eachAsync<T>(array, async (item, index) => {
    result.push((await iterator(item, index, array)) as U)
  })
  return result
}

export const repeat: (count: number, iterator: (index: number) => void) => void = (
  count,
  iterator,
) => {
  Array.from(Array(count)).forEach((__, index) => {
    iterator(index)
  })
}

export const repeatAsync: (
  count: number,
  iterator: (index: number) => Promise<void>,
) => Promise<void> = async (count, iterator) => {
  await mapSeriesAsync(Array.from(Array(count)), (__, index) => iterator(index))
}

export const toExpressErrorMw: Helperable['toExpressErrorMw'] =
  (errorHandler) =>
  (err: RichError, req, res, next): void => {
    asCallback<void>(
      Promise.resolve().then(() => errorHandler(err, req, res)),
      next,
    )
  }

export const toExpressMw: Helperable['toExpressMw'] =
  (handler) =>
  (req, res, next): void => {
    asCallback<void>(
      Promise.resolve().then(() => handler(req, res)),
      next,
    )
  }
