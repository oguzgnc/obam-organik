import express from 'express'
import { environment } from './config/environment.js'
import { errorHandler } from './middlewares/error-handler.middleware.js'
import { corsMiddleware } from './middlewares/cors.middleware.js'
import { healthRouter } from './routes/health.routes.js'

const app = express()

app.use(corsMiddleware)
app.use(express.json({ limit: '1mb' }))
app.use('/api', healthRouter)
app.use(errorHandler)

app.listen(environment.port, () => {
  console.log(`OBAM ORGANİK API listening on port ${environment.port}.`)
})
