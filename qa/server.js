/*
 * A small web server for the built site in public/, for the QA scripts.
 * It answers like the real host: it compresses text and it answers an
 * unknown address with the "page not found" page and status 404.
 * It does not know the redirects of static/_redirects. Those are tested in
 * scripts/redirects.test.js and on the Netlify preview.
 */
const fs = require('node:fs')
const http = require('node:http')
const path = require('node:path')
const zlib = require('node:zlib')

const publicDir = path.join(__dirname, '..', 'public')

const types = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
}

// The file for an address, or nothing: /about/ is public/about/index.html
const fileOf = address => {
  const file = path.join(publicDir, decodeURIComponent(address))

  if (!file.startsWith(publicDir)) {
    return undefined
  }

  if (fs.existsSync(file) && fs.statSync(file).isFile()) {
    return file
  }

  const index = path.join(file, 'index.html')

  return fs.existsSync(index) ? index : undefined
}

const answer = (request, response) => {
  const address = new URL(request.url, 'http://localhost').pathname
  const found = fileOf(address)
  const file = found || path.join(publicDir, '404.html')

  if (!fs.existsSync(file)) {
    response.writeHead(404).end('Not found')
    return
  }

  const type = types[path.extname(file)] || 'application/octet-stream'
  const isText = /text|json|xml|svg|manifest/.test(type)
  const acceptsGzip = /gzip/.test(request.headers['accept-encoding'] || '')
  // Files with a hash in the name never change
  const isHashed = /-[0-9a-f]{20,}\./.test(file)
  const body = fs.readFileSync(file)
  const headers = {
    'Cache-Control': isHashed
      ? 'public, max-age=31536000, immutable'
      : 'public, max-age=0, must-revalidate',
    'Content-Type': type,
  }

  if (isText && acceptsGzip) {
    headers['Content-Encoding'] = 'gzip'
  }

  response.writeHead(found ? 200 : 404, headers)
  response.end(isText && acceptsGzip ? zlib.gzipSync(body) : body)
}

// Starts the server on a free port. Gives its address and a way to stop it.
const start = () =>
  new Promise(resolve => {
    const server = http.createServer(answer)

    server.listen(0, '127.0.0.1', () =>
      resolve({
        stop: () => new Promise(done => server.close(done)),
        url: `http://127.0.0.1:${server.address().port}`,
      })
    )
  })

// Every built page as an address: public/de/about/index.html is /de/about/
const pages = () =>
  fs
    .readdirSync(publicDir, { recursive: true })
    .filter(file => path.basename(file) === 'index.html')
    .map(file => `/${path.dirname(file)}/`.replace('/./', '/'))
    .sort()

module.exports = { pages, publicDir, start }
