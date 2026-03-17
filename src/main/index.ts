import 'reflect-metadata'

import { cluster } from './config'
import { log } from './log'
import { run as runMaster } from './master'
import { worker } from './worker'

if (cluster.workers !== 0) {
  runMaster()
} else {
  worker.run().catch((err) => {
    log.error(err)
    process.exit(1)
  })
}
