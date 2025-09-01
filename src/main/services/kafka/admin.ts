import { ServiceBase } from '../service-base'
import { KafkaAdminClientable } from '../../types/kafka'
import {
  AclOperationTypes,
  AclPermissionTypes,
  AclResourceTypes,
  Admin,
  ITopicConfig,
  Kafka,
  ResourcePatternTypes,
} from 'kafkajs'
import { Logger } from 'winston'

export class KafkaAdminClient extends ServiceBase<undefined> implements KafkaAdminClientable {
  protected _adminClient: Admin

  constructor(log: Logger, kafka: Kafka) {
    super('kafka-admin', log)
    this._adminClient = kafka.admin()
  }

  public get adminClient(): Admin {
    return this._adminClient
  }

  public async run(): Promise<boolean> {
    try {
      this.adminClient.connect()
      return true
    } catch (err: any) {
      this._log.error('Admin client failed to connect')
      this._log.error(err)
      return false
    }
  }

  public async end(): Promise<boolean> {
    try {
      this.adminClient.disconnect()
      return true
    } catch (err: any) {
      this._log.error('Admin client failed to disconnect')
      this._log.error(err)
      return false
    }
  }

  public async listTopics(): Promise<string[]> {
    return this.adminClient.listTopics()
  }

  public async createTopics(topics: ITopicConfig[]): Promise<void> {
    try {
      await this.adminClient.createTopics({ topics })
    } catch (err) {
      this._log.error('Admin client failed to create topics')
      this._log.error(err)
      throw err
    }
  }

  public async deleteTopics(topics: string[]): Promise<void> {
    try {
      await this.adminClient.deleteTopics({ topics })
    } catch (err) {
      this._log.error('Admin client failed to delete topics')
      this._log.error(err)
      throw err
    }
  }

  public async deleteMessages(topic: string): Promise<void> {
    try {
      await this.adminClient.deleteTopicRecords({ topic, partitions: [] })
    } catch (err) {
      this._log.error('Admin client failed to delete messages')
      this._log.error(err)
      throw err
    }
  }

  public async addTopicUser(topic: string, username: string): Promise<void> {
    try {
      await this.adminClient.createAcls({
        acl: [
          {
            host: '*',
            operation: AclOperationTypes.ALL,
            principal: `User:${username}`,
            permissionType: AclPermissionTypes.ALLOW,
            resourceName: topic,
            resourceType: AclResourceTypes.TOPIC,
            resourcePatternType: ResourcePatternTypes.LITERAL,
          }
        ]
      })
    } catch (err) {
      this._log.error(`Admin client failed to add user ${username}`)
      this._log.error(err)
      throw err
    }
  }
}