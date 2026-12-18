import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';

// Le point d'entrée Vercel lit la configuration de l'environnement : on la fixe pour le test,
// y compris quand les tests tournent pendant la construction sur Vercel
vi.stubEnv('NODE_ENV', 'test');
const { default: app } = await import('../src/index.js');

describe('Point d’entrée Vercel', () => {
  it('exporte l’application Express complète', async () => {
    const res = await request(app).get('/api/inconnue');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'not_found' });
  });

  it('applique la sécurité sans révéler Express', async () => {
    const res = await request(app).get('/api/inconnue');
    expect(res.headers['x-powered-by']).toBeUndefined();
    expect(res.headers['x-content-type-options']).toBe('nosniff');
  });
});
