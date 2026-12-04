'use strict';

// A message-level model: no sockets, byte parser, freshness, or shared cache.
function makeServer() {
  const resources = new Map();

  function put(path, body) {
    const version = (resources.get(path)?.version ?? 0) + 1;
    resources.set(path, { body, version, etag: `"v${version}"` });
  }

  function get(path, ifNoneMatch) {
    const resource = resources.get(path);
    if (!resource) return { status: 404 };
    const { body, etag } = resource;
    return etag === ifNoneMatch ? { status: 304, etag } : { status: 200, etag, body };
  }

  return { put, get };
}

function makeRevalidatingClient(server) {
  const cache = new Map();
  return path => {
    const previous = cache.get(path);
    const response = server.get(path, previous?.etag);
    if (response.status === 200) {
      cache.set(path, { etag: response.etag, body: response.body });
      return { status: 200, body: response.body, reused: false };
    }
    if (response.status === 304 && previous) {
      return { status: 304, body: previous.body, reused: true };
    }
    cache.delete(path);
    return { status: response.status, reused: false };
  };
}

if (require.main === module) {
  const server = makeServer();
  const get = makeRevalidatingClient(server);
  server.put('/notes', 'first draft');
  console.log(get('/notes'));
  console.log(get('/notes'));
  server.put('/notes', 'revised draft');
  console.log(get('/notes'));
}

module.exports = { makeServer, makeRevalidatingClient };
