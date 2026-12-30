import type { NextRequest } from 'next/server';

const authApiBaseUrl =
  process.env.AUTH_API_URL ;
const authCookieName = process.env.AUTH_COOKIE_NAME ?? 'access_token';

const upstreamPaths = {
  'sign-in': {
    method: 'POST',
    path: process.env.AUTH_API_SIGN_IN_PATH ?? 'signin',
  },
  'sign-up': {
    method: 'POST',
    path: process.env.AUTH_API_SIGN_UP_PATH ?? 'signup',
  },
  me: {
    method: 'GET',
    path: process.env.AUTH_API_ME_PATH ?? 'me',
  },
} as const;

type AuthAction = keyof typeof upstreamPaths | 'sign-out';

function isAuthAction(action: string): action is AuthAction {
  return action in upstreamPaths || action === 'sign-out';
}

function rewriteAuthCookie(cookie: string): string {
  const [nameValue, ...attributes] = cookie.split(';');
  const forwardedAttributes = attributes.filter(
    (attribute) => !/^\s*(domain|path)=/i.test(attribute),
  );
  const cookieName = nameValue.split('=', 1)[0]?.trim();

  if (
    cookieName === authCookieName &&
    !forwardedAttributes.some((attribute) => /^\s*httponly\s*$/i.test(attribute))
  ) {
    forwardedAttributes.push('HttpOnly');
  }

  if (
    cookieName === authCookieName &&
    !forwardedAttributes.some((attribute) => /^\s*samesite=/i.test(attribute))
  ) {
    forwardedAttributes.push('SameSite=Lax');
  }

  if (
    cookieName === authCookieName &&
    process.env.NODE_ENV === 'production' &&
    !forwardedAttributes.some((attribute) => /^\s*secure\s*$/i.test(attribute))
  ) {
    forwardedAttributes.push('Secure');
  }

  return [nameValue, ...forwardedAttributes, 'Path=/'].join(';');
}

function createAuthCookie(token: string): string {
  const attributes = [
    `${encodeURIComponent(authCookieName)}=${token}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
  ];

  if (process.env.NODE_ENV === 'production') {
    attributes.push('Secure');
  }

  return attributes.join('; ');
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

async function proxyToAuthApi(
  request: NextRequest,
  upstreamPath: string,
  setAuthCookieFromResponse = false,
): Promise<Response> {
  const baseUrl = authApiBaseUrl!.replace(/\/+$/, '');
  const url = new URL(upstreamPath, `${baseUrl}/`);
  const headers = new Headers({
    accept: request.headers.get('accept') ?? 'application/json',
  });
  const contentType = request.headers.get('content-type');
  const cookie = request.headers.get('cookie');

  if (contentType) headers.set('content-type', contentType);
  if (cookie) headers.set('cookie', cookie);

  const hasBody = request.method !== 'GET' && request.method !== 'HEAD';
  const upstreamResponse = await fetch(url, {
    method: request.method,
    headers,
    body: hasBody ? await request.text() : undefined,
    cache: 'no-store',
  });

  const responseHeaders = new Headers();
  responseHeaders.set('cache-control', 'no-store');
  const responseContentType = upstreamResponse.headers.get('content-type');
  if (responseContentType) {
    responseHeaders.set('content-type', responseContentType);
  }

  for (const cookieHeader of upstreamResponse.headers.getSetCookie()) {
    responseHeaders.append('set-cookie', rewriteAuthCookie(cookieHeader));
  }

  let body =
    upstreamResponse.status === 204 || upstreamResponse.status === 304
      ? null
      : await upstreamResponse.text();

  if (setAuthCookieFromResponse && body) {
    try {
      const payload: unknown = JSON.parse(body);
      if (isRecord(payload) && typeof payload.access_token === 'string') {
        responseHeaders.append(
          'set-cookie',
          createAuthCookie(payload.access_token),
        );

        const safePayload = { ...payload };
        delete safePayload.access_token;
        delete safePayload.token_type;
        body = JSON.stringify(safePayload);
      }
    } catch {
      // Preserve the backend response when it is not JSON.
    }
  }

  return new Response(body, {
    status: upstreamResponse.status,
    headers: responseHeaders,
  });
}

function clearAuthCookie(request: NextRequest): Response {
  const secure =
    process.env.NODE_ENV === 'production' ||
    new URL(request.url).protocol === 'https:';
  const cookie = [
    `${encodeURIComponent(authCookieName)}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0',
    'Expires=Thu, 01 Jan 1970 00:00:00 GMT',
    ...(secure ? ['Secure'] : []),
  ].join('; ');

  return new Response(null, {
    status: 204,
    headers: { 'set-cookie': cookie },
  });
}

async function handleRequest(
  request: NextRequest,
  context: RouteContext<'/api/auth/[action]'>,
  method: 'GET' | 'POST',
): Promise<Response> {
  const { action } = await context.params;

  if (!isAuthAction(action)) {
    return Response.json({ message: 'Not found' }, { status: 404 });
  }

  if (action === 'sign-out') {
    if (method !== 'POST') {
      return Response.json(
        { message: 'Method not allowed' },
        { status: 405, headers: { Allow: 'POST' } },
      );
    }

    return clearAuthCookie(request);
  }

  const endpoint = upstreamPaths[action];
  if (endpoint.method !== method) {
    return Response.json(
      { message: 'Method not allowed' },
      { status: 405, headers: { Allow: endpoint.method } },
    );
  }

  if (
    method === 'POST' &&
    request.headers
      .get('content-type')
      ?.split(';', 1)[0]
      ?.trim()
      .toLowerCase() !== 'application/json'
  ) {
    return Response.json(
      { message: 'Content-Type must be application/json' },
      { status: 415 },
    );
  }

  return proxyToAuthApi(request, endpoint.path, action === 'sign-in');
}

export async function GET(
  request: NextRequest,
  context: RouteContext<'/api/auth/[action]'>,
) {
  return handleRequest(request, context, 'GET');
}

export async function POST(
  request: NextRequest,
  context: RouteContext<'/api/auth/[action]'>,
) {
  return handleRequest(request, context, 'POST');
}
