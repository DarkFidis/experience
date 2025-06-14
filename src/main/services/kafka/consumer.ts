import { ServiceBase } from '../service-base'
import { KafkaConsumerable, KafkaLocalConfig } from '../../types/kafka'
import { Consumer, Kafka } from 'kafkajs'
import { Logger } from 'winston'

export class KafkaConsumer extends ServiceBase<KafkaLocalConfig> implements KafkaConsumerable {
  protected _consumer: Consumer

  constructor(log: Logger, kafka: Kafka, config?: KafkaLocalConfig) {
    super('kafka-consumer', log, config)
    this._consumer = kafka.consumer({ groupId: 'consumer'})
  }

  public get consumer(): Consumer {
    return this._consumer
  }

  public async run(): Promise<boolean> {
    try {
      await this.consumer.connect()
      return true
    } catch (err: any) {
      this._log.error('Consumer crashed')
      this._log.error(err.stack)
      return false
    }
  }

  public async end(): Promise<boolean> {
    try {
      await this.consumer.disconnect()
      return true
    } catch (err: any) {
      this._log.error('Consumer did not disconnect')
      return false
    }
  }

  public async subscribe(): Promise<void> {
    try {
      await this.consumer.subscribe({ topic: this.config.topic, fromBeginning: true})
      await this.consumer.run({
        eachMessage: async ({ topic, message }) => {
          this._log.info(`Received message from topic ${topic}`)
          this._log.info(message.value?.toString())
        }
      })
    } catch (err: any) {
      this._log.error('Consumer failed running')
      this._log.error(err.stack)
    }
  }
}