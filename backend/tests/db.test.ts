import mongoose from 'mongoose';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { connectDatabase, pingDatabase } from '../src/db.js';

// mongoose.connect est simulé : ces tests vérifient la logique de réutilisation, sans vraie base
afterEach(() => {
  vi.restoreAllMocks();
});

describe('Connexion à MongoDB', () => {
  it('n’ouvre qu’une seule connexion pour des requêtes simultanées', async () => {
    const connect = vi.spyOn(mongoose, 'connect').mockResolvedValue(mongoose);
    await Promise.all([connectDatabase('mongodb://a'), connectDatabase('mongodb://a')]);
    expect(connect).toHaveBeenCalledTimes(1);
    expect(connect.mock.calls[0]?.[1]).toMatchObject({ serverSelectionTimeoutMS: 5000 });
  });

  it('retente après un échec au lieu de garder l’erreur en cache', async () => {
    const { disconnectDatabase } = await import('../src/db.js');
    vi.spyOn(mongoose, 'disconnect').mockResolvedValue();
    await disconnectDatabase(); // repart d'un état neuf

    const connect = vi
      .spyOn(mongoose, 'connect')
      .mockRejectedValueOnce(new Error('Atlas injoignable'))
      .mockResolvedValueOnce(mongoose);
    await expect(connectDatabase('mongodb://b')).rejects.toThrow('Atlas injoignable');
    await expect(connectDatabase('mongodb://b')).resolves.toBeUndefined();
    expect(connect).toHaveBeenCalledTimes(2);
  });

  it('signale la base absente sans lever d’erreur', async () => {
    const { disconnectDatabase } = await import('../src/db.js');
    vi.spyOn(mongoose, 'disconnect').mockResolvedValue();
    await disconnectDatabase();
    vi.spyOn(mongoose, 'connect').mockRejectedValue(new Error('timeout'));
    expect(await pingDatabase('mongodb://c')).toBe(false);
  });
});
