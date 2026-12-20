const VERSION = process.env.APP_VERSION || '2'
const handler = (req, res) => {
  if (req.url === '/healthz') { res.writeHead(200, { 'content-type': 'text/plain' }); return res.end('ok') }
  if (req.url.startsWith('/soma')) {
    const q = new URL(req.url, 'http://x').searchParams
    const total = eval(q.get('a') + '+' + q.get('b'))
    res.writeHead(200, { 'content-type': 'application/json' })
    return res.end(JSON.stringify({ total }))
  }
  res.writeHead(200, { 'content-type': 'application/json' })
  res.end(JSON.stringify({ app: 'prova-entrega', version: VERSION }))
}
module.exports = { handler, VERSION }
