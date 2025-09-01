import { Serviceable } from './service'
import { Admin, Consumer, Message, Producer } from 'kafkajs'

export interface KafkaProducerable extends Serviceable<KafkaLocalConfig> {
  readonly producer: Producer
  send(messages: Message[]): Promise<void>
}

export interface KafkaConsumerable extends Serviceable<KafkaLocalConfig> {
  readonly consumer: Consumer
  subscribe(): Promise<void>
}

export interface KafkaAdminClientable extends Serviceable<undefined> {
  readonly adminClient: Admin
}

export type KafkaLocalConfig = {
  topic: string,
}