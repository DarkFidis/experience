import { Kafka, Message, Producer } from 'kafkajs'
import { ServiceBase } from '../service-base'
import { Logger } from 'winston'
import { KafkaLocalConfig, KafkaProducerable } from '../../types/kafka'

export class KafkaProducer extends ServiceBase<KafkaLocalConfig> implements KafkaProducerable {
  protected _producer: Producer

  constructor(log: Logger, kafka: Kafka, config?: KafkaLocalConfig) {
    super('kafka-producer', log, config)
    this._producer = kafka.producer()
  }

  public get producer(): Producer {
    return this._producer
  }

  public async run(): Promise<boolean> {
    try {
      await this.producer.connect()
      return true
    } catch (err: any) {
      this._log.error('Producer cannot connect to Kafka')
      this._log.error(err.message)
      return false
    }
  }

  public async end(): Promise<boolean> {
    try {
      await this.producer.disconnect()
      return true
    } catch (err: any) {
      this._log.error('Producer cannot disconnect to Kafka')
      this._log.error(err.message)
      return false
    }
  }

  public async send(messages: Message[]): Promise<void> {
    try {
      await this.producer.send({ messages, topic: this.config.topic })
    } catch (err: any) {
      this._log.error(`Cannot send message`)
      throw err
    }
  }
}