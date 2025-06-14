import * as express from 'express'
import { producerMw } from '../middlewares/kafka'
import { toExpressMw } from '../utils/helper'

const kafkaRouter = express.Router()

kafkaRouter.post('/', toExpressMw(producerMw))

export { kafkaRouter }