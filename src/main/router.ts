import cookieParserFactory from 'cookie-parser'
import corsFactory from 'cors'
import express from 'express'

import { helloWorldMw } from './middlewares/hello-world'
import { RegisterApp } from './types/web-server'
import { toExpressMw } from './utils/helper'
import { maxRequestSize } from './config'

const jsonBodyParserMw = express.json()
const urlencodedBodyParserMw = express.urlencoded()
const rawBodyParserMw = express.raw({ limit: `${maxRequestSize}kB`, type: '*/*' })
const cookieParserMw = cookieParserFactory()
const corsMw = corsFactory()

export const registerApp: RegisterApp = (app) => {
  app.use(corsMw, cookieParserMw, jsonBodyParserMw, urlencodedBodyParserMw, rawBodyParserMw)
  app.get('/', toExpressMw(helloWorldMw))
}
