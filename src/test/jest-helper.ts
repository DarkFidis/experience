import { JestErrorProps, JestHelper } from './types/jest-helper'

export const expectFnToThrow: JestHelper['expectFnToThrow'] = (fn, expected, props) => {
  try {
    fn()
  } catch (err) {
    verifyError(err, expected, props)
    return
  }
  throw new Error('function should throw a error')
}

export const expectPromiseToReject: JestHelper['expectPromiseToReject'] = async (
  promise,
  expected,
  props,
) => {
  try {
    await promise
  } catch (err) {
    verifyError(err, expected, props)
    return
  }
  throw new Error('promise should reject an error')
}

export const verifyError: JestHelper['verifyError'] = (
  err,
  expected: any,
  props: JestErrorProps,
) => {
  if (expected instanceof Error) {
    expect(err).toHaveProperty('constructor.name', expected.constructor.name)
    verifyErrorProps(err, expected as unknown as JestErrorProps)
  } else if (typeof expected === 'string' || expected instanceof RegExp) {
    expect(err).toBeInstanceOf(Error)
    verifyErrorProps(err, expected)
  } else if (typeof expected === 'function') {
    expect(err).toBeInstanceOf(expected)
    verifyErrorProps(err, props)
  } else {
    verifyErrorProps(err, expected)
  }
}

export const verifyErrorProps: JestHelper['verifyErrorProps'] = (err, props) => {
  if (typeof props === 'string' || props instanceof RegExp) {
    expect(err).toHaveProperty('message')
    expect(err.message).toMatch(props)
  } else if (props instanceof Error) {
    expect(err).toHaveProperty('message')
    expect(err.message).toMatch(props.message)
    if ((props as any).extra) {
      Object.keys((props as any).extra).forEach((name) => {
        expect(err.extra).toHaveProperty(name)

        expect(err.extra[name]).toMatch((props as any).extra[name])
      })
    }
  } else if (typeof props === 'object' && props) {
    Object.keys(props).forEach((name) => {
      expect(err).toHaveProperty(name)
      expect(err[name]).toMatch(props[name])
    })
  }
}
