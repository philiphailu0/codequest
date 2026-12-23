import { createServer } from 'node:http';
import { handleApi } from './api.js';

const port = Number(process.env.PORT || 3001);
createServer((req, res) => { handleApi(req, res).then(handled => { if (!handled && !res.writableEnded) { res.writeHead(404); res.end('Not found'); } }); })
  .listen(port);
