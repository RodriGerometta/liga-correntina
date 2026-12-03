import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

describe('GET /equipos', () => {
  it('devuelve los 8 equipos', async () => {
    const res = await request(app).get('/equipos')

    expect(res.status).toBe(200)
    expect(res.body).toHaveLength(8)
  })
})
