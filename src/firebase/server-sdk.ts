
import { initializeApp, getApp, getApps, type FirebaseApp, type AppOptions } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

function getAppOptions(): AppOptions {
    // In a deployed Firebase environment (like App Hosting),
    // initializeApp() automatically discovers the configuration.
    // Locally, it relies on the GOOGLE_APPLICATION_CREDENTIALS env var.
    // We remove the dependency on the problematic FIREBASE_SERVICE_ACCOUNT.
    return {};
}

// IMPORTANT: DO NOT MODIFY THIS FUNCTION
export function initializeFirebaseAdmin() {
  if (!getApps().length) {
    initializeApp(getAppOptions());
  }
  return getSdks(getApp());
}

export function getSdks(app: FirebaseApp) {
  return {
    app,
    auth: getAuth(app),
    firestore: getFirestore(app),
  };
}
