import { cluster as clusterConfig } from './config'
import { log } from './log'
import { Cluster } from './utils/cluster'
import { worker } from './worker'

export const run = (): void => {
  const cluster = new Cluster(log)
  cluster.clusterize(worker.run, clusterConfig)
  process.on('SIGUSR2', () => {
    log.warning('received SIGUSR2 signal : reloading workers')
    cluster.reload()
  })
}
