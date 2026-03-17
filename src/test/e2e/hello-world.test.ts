import { Response } from 'got'

import { clientHelper } from './utils/client-helper'
import { expectResponse } from './utils/e2e-helper'
import { e2eServer } from './utils/e2e-server'

describe('e2e tests', () => {
  beforeAll(() => e2eServer.start())
  afterAll(() => e2eServer.stop())
  describe('hello world', () => {
    it('should respond to GET /ping', async () => {
      // When
      const res: Response = await clientHelper.client('')
      // Then
      expectResponse(res, 200, { hello: 'world' })
    })
  })
})
