import { resolve } from 'path'

import coverageThresholds from '../../../coverage-threshold-integration.json'
import jestBaseConfig from '../../../jest.config'

const baseDir = resolve(__dirname, '..', '..', '..')

module.exports = {
  ...jestBaseConfig,
  coverageDirectory: resolve(baseDir, 'dist', 'coverage', 'integration'),
  coverageThreshold: { global: coverageThresholds },
  reporters: ['default', ['jest-junit', { outputName: 'junit-integration.xml' }]],
  testMatch: [resolve(baseDir, 'src', 'test', 'integration', '**/*.test.ts')],
}
