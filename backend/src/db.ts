import mongoose from 'mongoose';

mongoose.set('strictQuery', true);

/** Connexion en cours ou établie, partagée par toutes les requêtes du même processus */
let connecting: Promise<unknown> | null = null;

/**
 * Connexion à MongoDB, établie une seule fois puis réutilisée.
 * Sur Vercel, une même instance traite plusieurs requêtes : la réutiliser évite
 * d'ouvrir une connexion (TLS + authentification) à chaque message.
 * En cas d'échec, la prochaine requête retente (pas d'erreur figée en cache).
 */
export async function connectDatabase(uri: string): Promise<void> {
  if (mongoose.connection.readyState === mongoose.ConnectionStates.connected) return;
  connecting ??= mongoose
    .connect(uri, {
      serverSelectionTimeoutMS: 5000, // base injoignable : échec rapide, le site propose l'e-mail
      maxPoolSize: 5, // trafic très faible : peu de connexions ouvertes vers Atlas
      appName: 'portfolio-api',
    })
    .catch((error: unknown) => {
      connecting = null;
      throw error;
    });
  await connecting;
}

/** La base répond-elle ? (connexion si besoin, puis ping) */
export async function pingDatabase(uri: string): Promise<boolean> {
  try {
    await connectDatabase(uri);
    await mongoose.connection.db?.admin().ping();
    return true;
  } catch {
    return false;
  }
}

export async function disconnectDatabase(): Promise<void> {
  connecting = null;
  await mongoose.disconnect();
}
