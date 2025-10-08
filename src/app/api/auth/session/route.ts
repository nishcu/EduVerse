
import {getAuth} from 'firebase-admin/auth';
import {NextRequest, NextResponse} from 'next/server';
import {initializeFirebaseAdmin} from '@/firebase/server-sdk';
import {cookies} from 'next/headers';

// Initialize the Firebase Admin SDK.
initializeFirebaseAdmin();

/**
 * Handles the session logout process by revoking the user's session cookie.
 * This effectively logs the user out from the server's perspective.
 *
 * @param {NextRequest} request - The incoming Next.js request object.
 * @returns {NextResponse} A JSON response indicating the result of the operation.
 */
export async function POST(request: NextRequest) {
  try {
    // Revoke the session cookie from the client.
    const session = cookies().get('session')?.value;
    if (session) {
      const decodedIdToken = await getAuth().verifySessionCookie(session);
      await getAuth().revokeRefreshTokens(decodedIdToken.sub);
      cookies().delete('session');
    }
    return NextResponse.json({status: 'success'});
  } catch (error) {
    console.error('Session logout failed:', error);
    return NextResponse.json(
      {status: 'error', message: 'Internal Server Error'},
      {status: 500}
    );
  }
}
