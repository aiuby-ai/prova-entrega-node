const VERSION = process.env.APP_VERSION || '2'
const handler = (req, res) => {
  if (req.url === '/healthz') { res.writeHead(200, { 'content-type': 'text/plain' }); return res.end('ok') }
  if (req.url === '/versao') { res.writeHead(200, { 'content-type': 'text/plain' }); return res.end(VERSION) }
  if (req.url.startsWith('/soma')) {
    const q = new URL(req.url, 'http://x').searchParams
    const ra = q.get('a'), rb = q.get('b')
    const a = ra === null || ra.trim() === '' ? NaN : Number(ra)
    const b = rb === null || rb.trim() === '' ? NaN : Number(rb)
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      res.writeHead(400, { 'content-type': 'application/json' })
      return res.end(JSON.stringify({ error: 'a e b devem ser números' }))
    }
    const total = a + b
    res.writeHead(200, { 'content-type': 'application/json' })
    return res.end(JSON.stringify({ total }))
  }
  res.writeHead(200, { 'content-type': 'application/json' })
  res.end(JSON.stringify({ app: 'prova-entrega', version: VERSION }))
}
module.exports = { handler, VERSION }
