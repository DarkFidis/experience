import { Kafka } from 'kafkajs'
import { KafkaProducer } from './services/kafka/producer'
import { log } from './log'
import { KafkaConsumer } from './services/kafka/consumer'
import { KafkaLocalConfig } from './types/kafka'
import { KafkaAdminClient } from './services/kafka/admin'

export const kafka = new Kafka({
  brokers: ['localhost:9094'],
  clientId: 'kafka-demo',
})

export const kafkaConfig: KafkaLocalConfig = { topic: 'test' }

export const kafkaProducer = new KafkaProducer(log, kafka, kafkaConfig)
export const kafkaConsumer = new KafkaConsumer(log, kafka, kafkaConfig)
export const kafkaAdminClient = new KafkaAdminClient(log, kafka)