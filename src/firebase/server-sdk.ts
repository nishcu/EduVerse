
import { initializeApp, getApp, getApps, type FirebaseApp, type AppOptions } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

function getAppOptions(): AppOptions {
    const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT;

    if (serviceAccount) {
        try {
            const serviceAccountJson = JSON.parse(serviceAccount);
            return {
                credential: {
                    projectId: serviceAccountJson.project_id,
                    clientEmail: serviceAccountJson.client_email,
                    privateKey: serviceAccountJson.private_key,
                },
            };
        } catch (e: any) {
            console.error('Error parsing FIREBASE_SERVICE_ACCOUNT:', e.message);
        }
    }
    // Fallback for other environments or if service account is not set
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
