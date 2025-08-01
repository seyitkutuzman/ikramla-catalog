// src/server.ts
import express from 'express';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';       // ESM’de __dirname elde etmek için

// import.meta.url’dan gerçek dizini elde edin
const __dirname = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = join(__dirname, '../browser');

const app = express();
app.use(express.static(browserDistFolder));
app.get('*', (req, res) => {
  res.sendFile(join(browserDistFolder, 'index.html'));
});

const port = process.env['PORT'] || 4000;
app.listen(port, () => {
  console.log(`SSR server listening on http://localhost:${port}`);
});

export { app };
