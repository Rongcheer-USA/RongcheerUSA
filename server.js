import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.use('/assets', express.static(path.join(__dirname, 'assets')));
for (const slug of ['3d-aoi-inspection-usa', 'avi-cosmetic-inspection', 'photometric-stereo-vision']) {
  app.get(['/' + slug, '/' + slug + '/'], (_req, res) => {
    res.sendFile(path.join(__dirname, slug, 'index.html'));
  });
}
for (const f of ['llms.txt', 'robots.txt', 'sitemap.xml']) {
  app.get('/' + f, (_req, res) => res.sendFile(path.join(__dirname, f)));
}

app.get('/og.jpg', (_req, res) => {
  res.sendFile(path.join(__dirname, 'og.jpg'));
});

app.get('/rongcheer-usa-site.zip', (_req, res) => {
  res.download(path.join(__dirname, 'rongcheer-usa-site.zip'), 'rongcheer-usa-site.zip');
});

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
