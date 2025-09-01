import * as express from 'express'
import { createTopicUserMw, producerMw } from '../middlewares/kafka'
import { toExpressMw } from '../utils/helper'

const kafkaRouter = express.Router()

kafkaRouter.post('/produce', toExpressMw(producerMw))
kafkaRouter.post('/addUser', toExpressMw(createTopicUserMw))


export { kafkaRouter }