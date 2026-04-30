const fs = require('fs');
const path = require('path');
const admin = require('firebase-admin');

let initialized = false;

const loadServiceAccount = () => {
  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    return JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
  }

  const configuredPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
  if (configuredPath) {
    const absolutePath = path.isAbsolute(configuredPath)
      ? configuredPath
      : path.resolve(process.cwd(), configuredPath);

    return JSON.parse(fs.readFileSync(absolutePath, 'utf8'));
  }

  const localPath = path.join(__dirname, '..', 'serviceAccountKey.json');
  if (fs.existsSync(localPath)) {
    return JSON.parse(fs.readFileSync(localPath, 'utf8'));
  }

  throw new Error(
    'Firebase service account not configured. Set FIREBASE_SERVICE_ACCOUNT_PATH or FIREBASE_SERVICE_ACCOUNT_JSON.'
  );
};

const initializeFirebase = () => {
  if (initialized || admin.apps.length > 0) {
    initialized = true;
    return admin.app();
  }

  const serviceAccount = loadServiceAccount();
  const databaseURL =
    process.env.FIREBASE_DATABASE_URL ||
    `https://${serviceAccount.project_id}-default-rtdb.firebaseio.com`;

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL,
  });

  initialized = true;
  return admin.app();
};

initializeFirebase();

const db = admin.database();

module.exports = {
  admin,
  db,
  databaseURL: admin.app().options.databaseURL,
};