import type { RequestHandler } from 'express'
import { environment } from '../config/environment.js'

const allowedOrigins = new Set(environment.corsOrigins)

export const corsMiddleware: RequestHandler = (request, response, next) => {
  response.vary('Origin')

  const origin = request.get('Origin')
  if (origin && allowedOrigins.has(origin)) {
    response.setHeader('Access-Control-Allow-Origin', origin)
  }

  if (request.method === 'OPTIONS') {
    response.setHeader(
      'Access-Control-Allow-Methods',
      'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    )
    response.setHeader(
      'Access-Control-Allow-Headers',
      'Content-Type, Authorization',
    )
    response.status(204).end()
    return
  }

  next()
}
