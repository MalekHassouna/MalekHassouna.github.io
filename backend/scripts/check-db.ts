/**
 * Vérifie une base MongoDB (Atlas en production) avant de la confier à l'API :
 * connexion, lecture/écriture, index de suppression automatique (RGPD), droits limités.
 *
 * Usage (l'adresse secrète n'apparaît ni à l'écran ni dans l'historique du terminal) :
 *   read -rs -p "Adresse MongoDB : " MONGODB_URI && export MONGODB_URI && npm run db:check; unset MONGODB_URI
 */
import mongoose from 'mongoose';
import { Contact, RETENTION_DAYS } from '../src/contact/contact.model.js';
import { connectDatabase, disconnectDatabase } from '../src/db.js';

const uri = process.env.MONGODB_URI?.trim();
if (!uri || !/^mongodb(\+srv)?:\/\//.test(uri)) {
  console.error('MONGODB_URI absente ou invalide (doit commencer par mongodb+srv://).');
  process.exit(1);
}
const { hostname, pathname } = new URL(uri);
const dbName = decodeURIComponent(pathname.slice(1));
if (!dbName) {
  console.error('Ajoutez le nom de la base dans l’adresse : …mongodb.net/portfolio?…');
  process.exit(1);
}

let ok = true;
try {
  await connectDatabase(uri);
  const tls = uri.startsWith('mongodb+srv://') || /[?&](tls|ssl)=true/.test(uri);
  console.log(
    `✓ Connecté à ${hostname}, base « ${dbName} »${tls ? ' (connexion chiffrée TLS)' : ' (sans TLS : local uniquement)'}`,
  );

  // Crée l'index de suppression automatique s'il n'existe pas encore
  await Contact.syncIndexes();
  const ttl = (await Contact.collection.indexes()).find((i) => i.expireAfterSeconds !== undefined);
  if (ttl?.expireAfterSeconds === RETENTION_DAYS * 86400) {
    console.log(`✓ Messages supprimés automatiquement après ${RETENTION_DAYS} jours`);
  } else {
    ok = false;
    console.error('✗ Index de suppression automatique absent');
  }

  // Écriture puis suppression d'un message de vérification
  const doc = await Contact.create({
    name: 'Vérification',
    email: 'verification@exemple.fr',
    message: 'Message de vérification des droits.',
    lang: 'fr',
  });
  await Contact.deleteOne({ _id: doc._id });
  console.log('✓ Écriture et suppression autorisées (le message de test a été retiré)');

  // Moindre privilège : l'utilisateur ne doit pas pouvoir écrire dans une autre base
  try {
    const other = mongoose.connection.useDb('verification-droits').collection('test');
    await other.insertOne({ test: true });
    await other.drop();
    ok = false;
    console.warn(
      '✗ Cet utilisateur peut écrire dans d’autres bases : limitez-le à readWrite@' + dbName,
    );
  } catch {
    console.log(`✓ Droits limités à la base « ${dbName} » (moindre privilège)`);
  }
} catch (error) {
  ok = false;
  console.error(`✗ Échec : ${error instanceof Error ? error.message : error}`);
  console.error(
    '  Vérifiez le mot de passe, le nom d’utilisateur et l’accès réseau (Network Access).',
  );
} finally {
  await disconnectDatabase();
}
process.exit(ok ? 0 : 1);
