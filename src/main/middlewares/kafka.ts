import { RequestAsyncHandler } from '../types/middlewares'
import { BadRequestError } from '../errors/bad-request-error'
import { kafkaProducer } from '../kafka'
import { ServiceUnavailableError } from '../errors/service-unavailable-error'

export const producerMw: RequestAsyncHandler = async (req, res) => {
  const { messages } = req.body
  if (!messages) {
    throw new BadRequestError('Messages are required')
  }
  try {
    await kafkaProducer.send(messages)
    res.json({ message: 'Event successfully sent' })
  } catch (err) {
    throw new ServiceUnavailableError('Event sending failed')
  }
}