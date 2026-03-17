import { resolve } from 'node:path'
import { name } from './package.json'

import allThresholds from './coverage-threshold-all'
import e2eThresholds from './coverage-threshold-e2e.json'
import integrationThresholds from './coverage-threshold-integration.json'
import unitThresholds from './coverage-threshold-unit.json'

const coverageThreshold = {
  all: allThresholds,
  e2e: e2eThresholds,
  integration: integrationThresholds,
  unit: unitThresholds,
}

const baseDir = __dirname

export default {
  clearMocks: true,
  collectCoverageFrom: ['src/main/**/!(*.d)*.ts'],
  coverageDirectory: resolve(baseDir, 'dist', 'coverage', 'all'),
  coverageReporters: ['text', 'html'],
  coverageThreshold: { global: coverageThreshold },
  displayName: name,
  globalSetup: resolve(baseDir, 'jest-global-setup.ts'),
  modulePathIgnorePatterns: ['<rootDir>/dist/', '<rootDir>/tmp/'],
  preset: 'ts-jest',
  rootDir: baseDir,
  testEnvironment: 'node',
  testMatch: [resolve(baseDir, 'src', 'test', '{e2e,integration,unit}/**/*.test.ts')],
}
