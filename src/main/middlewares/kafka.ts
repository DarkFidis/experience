import { RequestAsyncHandler } from '../types/middlewares'
import { BadRequestError } from '../errors/bad-request-error'
import { kafkaAdminClient, kafkaProducer } from '../kafka'
import { ServiceUnavailableError } from '../errors/service-unavailable-error'

export const producerMw: RequestAsyncHandler = async (req, res) => {
  const { messages } = req.body
  if (!messages) {
    throw new BadRequestError('Messages are required')
  }
  try {
    await kafkaProducer.send(messages)
    res.json({ message: 'Event successfully sent' })
  } catch (err: any) {
    throw new ServiceUnavailableError('Event sending failed')
  }
}

export const createTopicUserMw: RequestAsyncHandler = async (req, res) => {
  const { topic, user } = req.body
  if (!topic) {
    throw new BadRequestError('Topic is required')
  }
  if (!user) {
    throw new BadRequestError('User is required')
  }
  try {
    await kafkaAdminClient.addTopicUser(topic, user)
    res.json({ message: `User ${user} successfully created for topic ${topic}` })
  } catch (err: any) {
    throw new ServiceUnavailableError(`Failed to add topic user`)
  }
}