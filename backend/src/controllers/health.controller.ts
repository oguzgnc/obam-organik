import type { RequestHandler } from 'express'
import type { HealthResponse } from '../types/health.js'

export const getHealth: RequestHandler = (_request, response) => {
  const result: HealthResponse = {
    status: 'ok',
    service: 'obam-organik-api',
  }

  response.status(200).json(result)
}
