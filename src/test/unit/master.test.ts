import { Logger } from 'winston'

import { cluster as clusterConfig } from '../../main/config'
import { Workerable } from '../../main/types/worker'

describe('master unit tests', () => {
  let Cluster: jest.Mock
  let log: jest.Mocked<Logger>
  let worker: jest.Mocked<Workerable>
  let run: jest.Mock
  let spyClusterConstructor: jest.SpyInstance
  let processOnMock: jest.SpyInstance
  beforeAll(() => {
    jest.doMock('../../main/utils/cluster')
    ;({ Cluster } = require('../../main/utils/cluster'))
    jest.doMock('../../main/log')
    ;({ log } = require('../../main/log'))
    jest.doMock('../../main/services/web-server')
    jest.doMock('../../main/worker')
    ;({ worker } = require('../../main/worker'))
    ;({ run } = require('../../main/master'))
    spyClusterConstructor = jest.spyOn(Cluster.prototype, 'constructor').mockImplementation()
    processOnMock = jest.spyOn(process, 'on').mockImplementation()
  })
  afterAll(() => {
    processOnMock.mockRestore()
    spyClusterConstructor.mockRestore()
  })
  it('should run the cluster', () => {
    // Given
    const cluster = new Cluster()
    processOnMock.mockImplementation((__, listener) => {
      listener()
      expect(cluster.reload).toHaveBeenCalled()
    })
    spyClusterConstructor.mockImplementation(() => cluster)
    // When
    run()
    // Then
    expect(spyClusterConstructor).toHaveBeenCalledWith(log)
    expect(cluster.clusterize).toHaveBeenCalledWith(worker.run, clusterConfig)
  })
})
