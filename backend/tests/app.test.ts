import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { loadConfig } from '../src/config.js';

const app = createApp(loadConfig({ NODE_ENV: 'test', CORS_ORIGINS: 'http://localhost:4200' }));

describe('API', () => {
  it('répond sur /api/health', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    // Les tests ne se connectent pas à MongoDB : la base est signalée absente
    expect(res.body).toEqual({ status: 'ok', database: 'down' });
  });

  it('renvoie une 404 en JSON pour une adresse inconnue', async () => {
    const res = await request(app).get('/api/inconnue');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'not_found' });
  });

  it('autorise le site Angular et lui seul (CORS)', async () => {
    const ok = await request(app).get('/api/health').set('Origin', 'http://localhost:4200');
    expect(ok.headers['access-control-allow-origin']).toBe('http://localhost:4200');

    const other = await request(app).get('/api/health').set('Origin', 'https://pirate.example');
    expect(other.headers['access-control-allow-origin']).toBeUndefined();
  });

  it('refuse un JSON mal formé ou trop gros', async () => {
    const bad = await request(app)
      .post('/api/health')
      .set('Content-Type', 'application/json')
      .send('{ "nom": ');
    expect(bad.status).toBe(400);
    expect(bad.body).toEqual({ error: 'bad_request' });

    const big = await request(app)
      .post('/api/health')
      .set('Content-Type', 'application/json')
      .send(JSON.stringify({ message: 'x'.repeat(20_000) }));
    expect(big.status).toBe(413);
  });

  it('envoie les en-têtes de sécurité et masque Express', async () => {
    const res = await request(app).get('/api/health');
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-powered-by']).toBeUndefined();
  });
});

describe('Configuration', () => {
  it('refuse une configuration invalide avec un message clair', () => {
    expect(() => loadConfig({ PORT: 'abc' })).toThrow(/Configuration invalide/);
    expect(() => loadConfig({ CORS_ORIGINS: 'pas-une-url' })).toThrow(/Configuration invalide/);
  });

  it('lit plusieurs adresses autorisées', () => {
    const config = loadConfig({ CORS_ORIGINS: 'http://a.fr, http://b.fr' });
    expect(config.CORS_ORIGINS).toEqual(['http://a.fr', 'http://b.fr']);
    expect(config.PORT).toBe(3000);
    expect(config.MONGODB_URI).toBe('mongodb://127.0.0.1:27017/portfolio');
  });

  it('refuse une adresse MongoDB invalide', () => {
    expect(() => loadConfig({ MONGODB_URI: 'http://localhost' })).toThrow(/mongodb:\/\//);
  });
});
