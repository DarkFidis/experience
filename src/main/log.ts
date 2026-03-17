import { Logger } from 'winston'

import { log as logConfig } from './config'
import { createAppLogger } from './utils/logger'

const log: Logger = createAppLogger({ appName: logConfig.name })

export { log }
