
import {getAuth} from 'firebase-admin/auth';
import {NextRequest, NextResponse} from 'next/server';
import {cookies} from 'next/headers';
import {initializeFirebaseAdmin} from '@/firebase/server-sdk';

// Initialize the Firebase Admin SDK.
initializeFirebaseAdmin();

/**
 * Handles the server-side sign-in process.
 * It verifies the Firebase ID token sent from the client, creates a session cookie,
 * and sets it in the response headers. This cookie is then used to authenticate
 * subsequent server-side requests.
 *
 * @param {NextRequest} request - The incoming Next.js request object, containing the ID token.
 * @returns {NextResponse} A JSON response indicating success or failure.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const idToken = body.idToken;

    // The session cookie will be valid for 14 days.
    const expiresIn = 60 * 60 * 24 * 14 * 1000;

    // Create the session cookie.
    const sessionCookie = await getAuth().createSessionCookie(idToken, {
      expiresIn,
    });

    // Set the cookie on the client.
    cookies().set('session', sessionCookie, {
      maxAge: expiresIn,
      httpOnly: true,
      secure: true,
    });

    return NextResponse.json({status: 'success'});
  } catch (error) {
    console.error('Session sign-in failed:', error);
    return NextResponse.json(
      {status: 'error', message: 'Internal Server Error'},
      {status: 500}
    );
  }
}
