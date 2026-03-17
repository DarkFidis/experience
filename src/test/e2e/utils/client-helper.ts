import got, { Got } from 'got'

class E2EClient {
  private _client: Got
  private _baseUrl: string

  constructor() {
    this._baseUrl = 'http://localhost:8342'
    this._client = got
  }

  public get client(): Got {
    return this._client
  }

  public get baseUrl(): string {
    return this._baseUrl
  }

  public async init() {
    const { webServer } = await import('../../../main/server')
    if (process.env.BASE_URL) {
      this._baseUrl = process.env.BASE_URL
    } else if (webServer.url) {
      this._baseUrl = webServer.url
    }
    this._client = got.extend({
      prefixUrl: this._baseUrl,
      responseType: 'json',
      retry: {
        limit: 0,
      },
      throwHttpErrors: false,
      timeout: {
        request: 5000,
      },
    })
  }
}

export const clientHelper = new E2EClient()
