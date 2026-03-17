import { resolve } from 'path'

import coverageThresholds from '../../../coverage-threshold-e2e.json'
import jestBaseConfig from '../../../jest.config'

const baseDir = resolve(__dirname, '..', '..', '..')

module.exports = {
  ...jestBaseConfig,
  coverageDirectory: resolve(baseDir, 'dist', 'coverage', 'e2e'),
  coverageThreshold: { global: coverageThresholds },
  reporters: ['default', ['jest-junit', { outputName: 'junit-e2e.xml' }]],
  testMatch: [resolve(baseDir, 'src', 'test', 'e2e', '**/*.test.ts')],
  testTimeout: 10000,
}
