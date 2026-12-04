/**
 * Tiny fetch wrapper for the admin API.
 *
 * Redirects to the login page when the session has expired or the local server
 * has stopped answering. Requests time out, so a wedged server or a laptop
 * waking from sleep can never leave a caller hanging forever.
 */

/** Requests give up after this long, so the UI can recover instead of freezing. */
const REQUEST_TIMEOUT_MS = 20_000;

/** Set once the session is gone or the server is unreachable; callers check it. */
let authLost = false;

export function isAuthLost() {
  return authLost;
}

/** True for network errors and timeouts - no response was received at all. */
export function isNetworkError(error) {
  return Boolean(error?.network);
}

function markAuthLost() {
  if (authLost) return;
  authLost = true;
  // Give any in-flight toast a moment, then leave the stale screen behind.
  // A reload re-checks auth and lands on /login when the session is gone.
  setTimeout(() => window.location.assign('/login'), 400);
}

export async function api(path, { method = 'GET', body, headers = {} } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  let response;
  try {
    response = await fetch(`/api${path}`, {
      method,
      headers: { 'Content-Type': 'application/json', ...headers },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    });
  } catch (error) {
    const wrapped = new Error(
      error?.name === 'AbortError'
        ? 'The local server is not responding. Reconnecting…'
        : 'Could not reach the local server.',
    );
    wrapped.network = true;
    throw wrapped;
  } finally {
    clearTimeout(timer);
  }

  if (response.status === 401) {
    markAuthLost();
    throw new Error('Not authenticated');
  }

  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    const error = new Error(data.error || `Request failed (${response.status})`);
    error.status = response.status;
    // Some failures carry extra detail (e.g. which lines are over stock).
    error.data = data;
    throw error;
  }
  return data;
}

export const get = (path) => api(path);
export const post = (path, body) => api(path, { method: 'POST', body });
export const put = (path, body) => api(path, { method: 'PUT', body });
export const del = (path) => api(path, { method: 'DELETE' });
