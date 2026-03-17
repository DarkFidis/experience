import { Logger } from 'winston'
import type { Address, ClusterSettings, Worker } from 'node:cluster'
import cluster from 'node:cluster'
import { openSync } from 'node:fs'
import { mkdirp } from 'mkdirp'
import { cpus } from 'node:os'

import { Clusterable, ClusterConfig } from '../types/cluster'
import { repeat } from './helper'

const defaultWorkers = cpus().length

export class Cluster implements Clusterable {
  protected _log: Logger

  constructor(log: Logger) {
    this._log = log
  }

  public clusterize(fn: () => Promise<void>, clusterConfig: ClusterConfig): void {
    const log = this._log
    if (!cluster.isPrimary) {
      void fn().then(() => {
        log.debug('clusterized function ended')
      })
      return
    }
    const noWorkers = clusterConfig.workers ?? defaultWorkers
    const settings: ClusterSettings = { ...clusterConfig.settings }
    if (clusterConfig.stdoutFile || clusterConfig.stderrFile) {
      settings.stdio = ['pipe', 'pipe', 'pipe', 'ipc']
      const createFileStream = (filePath: string): number => {
        mkdirp.sync(filePath)
        return openSync(filePath, 'a')
      }
      if (clusterConfig.stdoutFile) {
        settings.stdio[1] = createFileStream(clusterConfig.stdoutFile)
      }
      if (clusterConfig.stderrFile) {
        settings.stdio[2] = createFileStream(clusterConfig.stderrFile)
      }
    }
    log.info(`going to launch ${noWorkers} workers.`)
    cluster.setupMaster(settings)
    cluster.on('fork', (worker: Worker) => {
      const id = worker.id
      const pid = worker.process.pid
      log.warning(`worker #${id} (pid:${pid}) forked`)
    })
    cluster.on('online', (worker: Worker) => {
      const id = worker.id
      const pid = worker.process.pid
      log.warning(`worker #${id} (pid:${pid}) is online`)
    })
    cluster.on('listening', (worker: Worker, address: Address) => {
      const id = worker.id
      const pid = worker.process.pid
      log.warning(`worker #${id} (pid:${pid}) is listening to port ${address.port}`)
    })
    cluster.on('exit', (worker: Worker, code: number, signal: string) => {
      const workerId = worker.id
      const pid = worker.process.pid
      log.warning(`worker #${workerId} (pid:${pid}) died with code: ${code} and signal: ${signal}`)
      if (code !== 0) {
        this.launchWorker(noWorkers)
      }
    })
    repeat(noWorkers, (index) => {
      setTimeout(() => {
        this.launchWorker(noWorkers)
      }, index * 3000)
    })
    log.warning(`/!\\ to reload workers : kill -s SIGUSR2 ${process.pid}`)
  }

  public launchWorker(workersCount: number): void {
    const log = this._log
    log.warning('launching a new worker...')
    cluster.fork({ CLUSTER_WORKERS: workersCount })
  }

  public reload(): void {
    const items = Object.values(cluster.workers || [])
    items.forEach((worker) => {
      if (!worker) {
        return
      }
      const timeout = worker.id * 3000
      this.launchWorker(items.length)
      setTimeout(() => {
        this.shutdownWorker(worker.id)
      }, timeout)
    })
  }

  public shutdown(): void {
    Object.values(cluster.workers || []).forEach((worker) => {
      if (!worker) {
        return
      }
      const timeout = worker.id * 3000
      setTimeout(() => {
        this.shutdownWorker(worker.id)
      }, timeout)
    })
  }

  public shutdownWorker(workerId: number): boolean {
    const log = this._log
    const worker: Worker | undefined = cluster.workers?.[workerId]
    if (!worker) {
      return false
    }
    const pid = worker.process.pid
    log.info(`shutdowning worker #${workerId} (pid:${pid})...`)
    worker.send('shutdown')
    return true
  }
}
