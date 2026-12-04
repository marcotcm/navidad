import {
  localClaimGift,
  localFetchClaimedGifts,
  localFetchUser,
  localLogin,
  localRegister,
  localSaveOpenedDay,
} from './localStore';

const USE_LOCAL_STORE = import.meta.env.PROD;

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(data.error || `Error HTTP ${response.status}`);
    err.status = response.status;
    throw err;
  }
  return data;
}

async function withApiOrLocal(apiFn, localFn) {
  if (USE_LOCAL_STORE) {
    return localFn();
  }

  try {
    return await apiFn();
  } catch (err) {
    // Fallback to localStore if running a static preview without dev middleware
    if (err?.status === 404) {
      return localFn();
    }
    throw err;
  }
}

/**
 * Registers a new user (JSON file in dev, seeded localStorage in production).
 */
export function registerUser(username, password) {
  return withApiOrLocal(
    () =>
      requestJson('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      }),
    () => localRegister(username, password),
  );
}

/**
 * Authenticates an existing user.
 */
export function loginUser(username, password) {
  return withApiOrLocal(
    () =>
      requestJson('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      }),
    () => localLogin(username, password),
  );
}

/**
 * Fetches current user profile and openedDays.
 */
export function fetchUser(username) {
  return withApiOrLocal(
    () => requestJson(`/api/users/${encodeURIComponent(username)}`),
    () => localFetchUser(username),
  );
}

/**
 * Persists a newly opened advent day.
 */
export function saveOpenedDay(username, day) {
  return withApiOrLocal(
    () =>
      requestJson('/api/users/open-day', {
        method: 'POST',
        body: JSON.stringify({ username, day }),
      }),
    () => localSaveOpenedDay(username, day),
  );
}

/**
 * Fetches claimed gifts for a user.
 */
export function fetchClaimedGifts(username) {
  return withApiOrLocal(
    () => requestJson(`/api/reclamados?username=${encodeURIComponent(username)}`),
    () => localFetchClaimedGifts(username),
  );
}

/**
 * Claims a reclamable gift and saves it in the claimed gifts list.
 */
export function claimGift(payload) {
  return withApiOrLocal(
    () =>
      requestJson('/api/reclamados/claim', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    () => localClaimGift(payload),
  );
}
