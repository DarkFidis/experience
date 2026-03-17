import nodeConfig from 'config'

import { Config } from './types/config'

export const cluster = nodeConfig.has('cluster')
  ? nodeConfig.get<Config['cluster']>('cluster')
  : { workers: 0 }

export const log = nodeConfig.has('log')
  ? nodeConfig.get<Config['log']>('log')
  : { level: 'debug', name: 'Express-template' }

export const maxRequestSize = nodeConfig.has('server.maxRequestSize')
  ? nodeConfig.get<Config['maxRequestSize']>('server.maxRequestSize')
  : 1024
