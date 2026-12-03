import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

let server: Server
let url: string

beforeAll(async () => {
  await new Promise<void>((listo) => {
    server = app.listen(0, () => listo())
  })
  url = `http://localhost:${(server.address() as AddressInfo).port}`
})

afterAll(() => {
  server.close()
})

describe('E2E: servidor levantado', () => {
  it('responde la lista de equipos por HTTP', async () => {
    const res = await fetch(`${url}/equipos`)

    expect(res.status).toBe(200)
    expect(await res.json()).toContainEqual({ id: 'boca-unidos', nombre: 'Boca Unidos' })
  })
})
