import { resolve } from 'path'

import coverageThresholds from '../../../coverage-threshold-unit.json'
import jestBaseConfig from '../../../jest.config'

const baseDir = resolve(__dirname, '..', '..', '..')

module.exports = {
  ...jestBaseConfig,
  coverageDirectory: resolve(baseDir, 'dist', 'coverage', 'unit'),
  coverageThreshold: { global: coverageThresholds },
  reporters: ['default', ['jest-junit', { outputName: 'junit-unit.xml' }]],
  testMatch: [resolve(baseDir, 'src', 'test', 'unit', '**/*.test.ts')],
}
