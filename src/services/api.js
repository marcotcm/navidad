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
    throw new Error(data.error || `Error HTTP ${response.status}`);
  }
  return data;
}

/**
 * Registers a new user in data/users.json.
 */
export function registerUser(username, password) {
  return requestJson('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

/**
 * Authenticates an existing user against data/users.json.
 */
export function loginUser(username, password) {
  return requestJson('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

/**
 * Fetches current user profile and openedDays from data/users.json.
 */
export function fetchUser(username) {
  return requestJson(`/api/users/${encodeURIComponent(username)}`);
}

/**
 * Persists a newly opened advent day in data/users.json.
 */
export function saveOpenedDay(username, day) {
  return requestJson('/api/users/open-day', {
    method: 'POST',
    body: JSON.stringify({ username, day }),
  });
}

/**
 * Fetches claimed gifts from data/reclamados.json for a user.
 */
export function fetchClaimedGifts(username) {
  return requestJson(`/api/reclamados?username=${encodeURIComponent(username)}`);
}

/**
 * Claims a reclamable gift and saves it in data/reclamados.json.
 */
export function claimGift(payload) {
  return requestJson('/api/reclamados/claim', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
