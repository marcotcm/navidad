import initialClaimedDb from '../../data/reclamados.json';
import initialUsersDb from '../../data/users.json';
import regalosData from '../data/regalos.json';
import { isDayUnlocked } from '../utils/adventDays';

const USERS_STORAGE_KEY = 'calendario_db_users_v1';
const CLAIMED_STORAGE_KEY = 'calendario_db_reclamados_v1';

function isAdminUser(user) {
  return user?.role === 'admin' || user?.username?.toLowerCase() === 'marco1';
}

function sanitizeUser(user) {
  const isAdmin = isAdminUser(user);
  return {
    id: user.id,
    username: user.username,
    isAdmin,
    openedDays: isAdmin ? [] : Array.isArray(user.openedDays) ? user.openedDays : [],
  };
}

function readUsersDb() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.users)) {
        return parsed;
      }
    }
  } catch {
    // Fall back to bundled initial users.
  }

  const seeded = {
    users: Array.isArray(initialUsersDb?.users) ? initialUsersDb.users : [],
  };
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(seeded));
  return seeded;
}

function writeUsersDb(data) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(data));
}

function readClaimedDb() {
  try {
    const raw = localStorage.getItem(CLAIMED_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.reclamados)) {
        return parsed;
      }
    }
  } catch {
    // Fall back to bundled initial claimed list.
  }

  const seeded = {
    reclamados: Array.isArray(initialClaimedDb?.reclamados)
      ? initialClaimedDb.reclamados
      : [],
  };
  localStorage.setItem(CLAIMED_STORAGE_KEY, JSON.stringify(seeded));
  return seeded;
}

function writeClaimedDb(data) {
  localStorage.setItem(CLAIMED_STORAGE_KEY, JSON.stringify(data));
}

export function localRegister(username, password) {
  const cleanName = String(username || '').trim();
  const cleanPass = String(password || '').trim();

  if (!cleanName || !cleanPass) {
    throw new Error('Ingresa un nombre y una contraseña.');
  }

  const db = readUsersDb();
  const exists = db.users.some(
    (u) => u.username.toLowerCase() === cleanName.toLowerCase(),
  );
  if (exists) {
    throw new Error('Ese nombre de usuario ya existe.');
  }

  const newUser = {
    id: Date.now().toString(36),
    username: cleanName,
    password: cleanPass,
    openedDays: [],
    createdAt: new Date().toISOString(),
  };
  db.users.push(newUser);
  writeUsersDb(db);

  return { user: sanitizeUser(newUser) };
}

export function localLogin(username, password) {
  const cleanName = String(username || '').trim();
  const cleanPass = String(password || '').trim();

  if (!cleanName || !cleanPass) {
    throw new Error('Ingresa un nombre y una contraseña.');
  }

  const db = readUsersDb();
  const found = db.users.find(
    (u) =>
      u.username.toLowerCase() === cleanName.toLowerCase() &&
      u.password === cleanPass,
  );

  if (!found) {
    throw new Error('Nombre o contraseña incorrectos.');
  }

  return { user: sanitizeUser(found) };
}

export function localFetchUser(username) {
  const db = readUsersDb();
  const found = db.users.find(
    (u) => u.username.toLowerCase() === String(username || '').toLowerCase(),
  );

  if (!found) {
    throw new Error('Usuario no encontrado.');
  }

  return { user: sanitizeUser(found) };
}

export function localSaveOpenedDay(username, day) {
  const dayNumber = Number(day);
  if (!Number.isInteger(dayNumber) || dayNumber < 1 || dayNumber > 24) {
    throw new Error('Día inválido.');
  }

  const db = readUsersDb();
  const userIndex = db.users.findIndex(
    (u) => u.username.toLowerCase() === String(username || '').toLowerCase(),
  );
  if (userIndex === -1) {
    throw new Error('Usuario no encontrado.');
  }

  if (isAdminUser(db.users[userIndex])) {
    return { openedDays: [], persisted: false };
  }

  if (!isDayUnlocked(dayNumber, new Date(), false)) {
    throw new Error(`Aún no puedes abrir el día ${dayNumber} de diciembre.`);
  }

  const currentDays = Array.isArray(db.users[userIndex].openedDays)
    ? db.users[userIndex].openedDays
    : [];

  if (!currentDays.includes(dayNumber)) {
    db.users[userIndex].openedDays = [...currentDays, dayNumber].sort((a, b) => a - b);
    writeUsersDb(db);
  }

  return { openedDays: db.users[userIndex].openedDays };
}

export function localFetchClaimedGifts(username) {
  const db = readUsersDb();
  const foundUser = db.users.find(
    (u) => u.username.toLowerCase() === String(username || '').toLowerCase(),
  );
  if (isAdminUser(foundUser)) {
    return { reclamados: [] };
  }

  const claimedDb = readClaimedDb();
  const list = username
    ? claimedDb.reclamados.filter(
        (item) => item.username.toLowerCase() === String(username).toLowerCase(),
      )
    : claimedDb.reclamados;

  return { reclamados: list };
}

export function localClaimGift(payload) {
  const dayNumber = Number(payload?.dia);
  const cleanName = String(payload?.username || '').trim();

  const db = readUsersDb();
  const foundUser = db.users.find(
    (u) => u.username.toLowerCase() === cleanName.toLowerCase(),
  );
  if (!foundUser) {
    throw new Error('Usuario no encontrado.');
  }

  const gift = regalosData.find((g) => g.dia === dayNumber);
  if (!gift || !gift.reclamable) {
    throw new Error('Este regalo no es reclamable.');
  }

  const claimedItem = {
    id: `${dayNumber}-${Date.now().toString(36)}`,
    dia: dayNumber,
    username: foundUser.username,
    titulo: payload?.titulo || gift.data?.titulo || `Regalo día ${dayNumber}`,
    tipo: payload?.tipo || gift.tipo,
    descripcion: payload?.descripcion || gift.descripcion || '',
    claimedAt: new Date().toISOString(),
  };

  if (isAdminUser(foundUser)) {
    return { claimedItem, persisted: false };
  }

  const claimedDb = readClaimedDb();
  const alreadyExists = claimedDb.reclamados.some(
    (item) =>
      item.dia === dayNumber &&
      item.username.toLowerCase() === foundUser.username.toLowerCase(),
  );

  if (!alreadyExists) {
    claimedDb.reclamados.push(claimedItem);
    claimedDb.reclamados.sort((a, b) => a.dia - b.dia);
    writeClaimedDb(claimedDb);
  }

  const userList = claimedDb.reclamados.filter(
    (item) => item.username.toLowerCase() === foundUser.username.toLowerCase(),
  );

  return {
    reclamados: userList,
    claimedItem,
    persisted: true,
  };
}
