import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const DB_PATH = path.resolve(process.cwd(), 'data', 'users.json')
const CLAIMED_PATH = path.resolve(process.cwd(), 'data', 'reclamados.json')
const GIFTS_PATH = path.resolve(process.cwd(), 'src', 'data', 'regalos.json')

function ensureJsonFile(filePath, defaultPayload) {
  const dir = path.dirname(filePath)
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultPayload, null, 2), 'utf-8')
  }
}

function readDb() {
  ensureJsonFile(DB_PATH, { users: [] })
  const raw = fs.readFileSync(DB_PATH, 'utf-8')
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed.users) ? parsed : { users: [] }
  } catch {
    return { users: [] }
  }
}

function writeDb(data) {
  ensureJsonFile(DB_PATH, { users: [] })
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8')
}

function readClaimedDb() {
  ensureJsonFile(CLAIMED_PATH, { reclamados: [] })
  const raw = fs.readFileSync(CLAIMED_PATH, 'utf-8')
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed.reclamados) ? parsed : { reclamados: [] }
  } catch {
    return { reclamados: [] }
  }
}

function writeClaimedDb(data) {
  ensureJsonFile(CLAIMED_PATH, { reclamados: [] })
  fs.writeFileSync(CLAIMED_PATH, JSON.stringify(data, null, 2), 'utf-8')
}

function readGiftsJson() {
  if (!fs.existsSync(GIFTS_PATH)) return []
  try {
    const parsed = JSON.parse(fs.readFileSync(GIFTS_PATH, 'utf-8'))
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeGiftsJson(gifts) {
  fs.writeFileSync(GIFTS_PATH, JSON.stringify(gifts, null, 2), 'utf-8')
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = ''
    req.on('data', (chunk) => {
      body += chunk
    })
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {})
      } catch (err) {
        reject(err)
      }
    })
    req.on('error', reject)
  })
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.end(JSON.stringify(payload))
}

function isAdminUser(user) {
  return user?.role === 'admin' || user?.username?.toLowerCase() === 'marco1'
}

function sanitizeUser(user) {
  const isAdmin = isAdminUser(user)
  return {
    id: user.id,
    username: user.username,
    isAdmin,
    openedDays: isAdmin ? [] : Array.isArray(user.openedDays) ? user.openedDays : [],
  }
}

function isDayAvailableToday(day) {
  const now = new Date()
  const month = now.getMonth()
  const today = now.getDate()
  if (month !== 11) {
    return false
  }
  return day >= 1 && day <= Math.min(today, 24)
}

function jsonUsersApiPlugin() {
  return {
    name: 'json-users-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/')) {
          return next()
        }

        const urlPath = req.url.split('?')[0]

        try {
          if (req.method === 'POST' && urlPath === '/api/auth/register') {
            const { username, password } = await readJsonBody(req)
            const cleanName = String(username || '').trim()
            const cleanPass = String(password || '').trim()

            if (!cleanName || !cleanPass) {
              return sendJson(res, 400, { error: 'Ingresa un nombre y una contraseña.' })
            }

            const db = readDb()
            const exists = db.users.some(
              (u) => u.username.toLowerCase() === cleanName.toLowerCase(),
            )
            if (exists) {
              return sendJson(res, 409, { error: 'Ese nombre de usuario ya existe.' })
            }

            const newUser = {
              id: Date.now().toString(36),
              username: cleanName,
              password: cleanPass,
              openedDays: [],
              createdAt: new Date().toISOString(),
            }
            db.users.push(newUser)
            writeDb(db)

            return sendJson(res, 201, {
              user: sanitizeUser(newUser),
            })
          }

          if (req.method === 'POST' && urlPath === '/api/auth/login') {
            const { username, password } = await readJsonBody(req)
            const cleanName = String(username || '').trim()
            const cleanPass = String(password || '').trim()

            if (!cleanName || !cleanPass) {
              return sendJson(res, 400, { error: 'Ingresa un nombre y una contraseña.' })
            }

            const db = readDb()
            const found = db.users.find(
              (u) =>
                u.username.toLowerCase() === cleanName.toLowerCase() &&
                u.password === cleanPass,
            )

            if (!found) {
              return sendJson(res, 401, { error: 'Nombre o contraseña incorrectos.' })
            }

            return sendJson(res, 200, {
              user: sanitizeUser(found),
            })
          }

          if (req.method === 'GET' && urlPath.startsWith('/api/users/')) {
            const targetName = decodeURIComponent(urlPath.replace('/api/users/', ''))
            const db = readDb()
            const found = db.users.find(
              (u) => u.username.toLowerCase() === targetName.toLowerCase(),
            )
            if (!found) {
              return sendJson(res, 404, { error: 'Usuario no encontrado.' })
            }
            return sendJson(res, 200, {
              user: sanitizeUser(found),
            })
          }

          if (req.method === 'POST' && urlPath === '/api/users/open-day') {
            const { username, day } = await readJsonBody(req)
            const dayNumber = Number(day)

            if (!Number.isInteger(dayNumber) || dayNumber < 1 || dayNumber > 24) {
              return sendJson(res, 400, { error: 'Día inválido.' })
            }

            const db = readDb()
            const userIndex = db.users.findIndex(
              (u) => u.username.toLowerCase() === String(username || '').toLowerCase(),
            )
            if (userIndex === -1) {
              return sendJson(res, 404, { error: 'Usuario no encontrado.' })
            }

            if (isAdminUser(db.users[userIndex])) {
              return sendJson(res, 200, {
                openedDays: [],
                persisted: false,
              })
            }

            if (!isDayAvailableToday(dayNumber)) {
              return sendJson(res, 403, {
                error: `Aún no puedes abrir el día ${dayNumber} de diciembre.`,
              })
            }

            const currentDays = Array.isArray(db.users[userIndex].openedDays)
              ? db.users[userIndex].openedDays
              : []

            if (!currentDays.includes(dayNumber)) {
              db.users[userIndex].openedDays = [...currentDays, dayNumber].sort((a, b) => a - b)
              writeDb(db)
            }

            return sendJson(res, 200, {
              openedDays: db.users[userIndex].openedDays,
            })
          }

          if (req.method === 'GET' && urlPath === '/api/reclamados') {
            const urlObj = new URL(req.url, 'http://localhost')
            const username = String(urlObj.searchParams.get('username') || '').trim()
            const db = readDb()
            const user = db.users.find(
              (u) => u.username.toLowerCase() === username.toLowerCase(),
            )
            if (isAdminUser(user)) {
              return sendJson(res, 200, { reclamados: [] })
            }

            const claimedDb = readClaimedDb()
            const list = username
              ? claimedDb.reclamados.filter(
                  (item) => item.username.toLowerCase() === username.toLowerCase(),
                )
              : claimedDb.reclamados

            return sendJson(res, 200, { reclamados: list })
          }

          if (req.method === 'POST' && urlPath === '/api/reclamados/claim') {
            const { username, dia, titulo, tipo, descripcion } = await readJsonBody(req)
            const dayNumber = Number(dia)
            const cleanName = String(username || '').trim()

            const db = readDb()
            const foundUser = db.users.find(
              (u) => u.username.toLowerCase() === cleanName.toLowerCase(),
            )
            if (!foundUser) {
              return sendJson(res, 404, { error: 'Usuario no encontrado.' })
            }

            const gifts = readGiftsJson()
            const giftIndex = gifts.findIndex((g) => g.dia === dayNumber)
            if (giftIndex === -1 || !gifts[giftIndex].reclamable) {
              return sendJson(res, 400, { error: 'Este regalo no es reclamable.' })
            }

            const claimedItem = {
              id: `${dayNumber}-${Date.now().toString(36)}`,
              dia: dayNumber,
              username: foundUser.username,
              titulo: titulo || gifts[giftIndex].data?.titulo || `Regalo día ${dayNumber}`,
              tipo: tipo || gifts[giftIndex].tipo,
              descripcion: descripcion || gifts[giftIndex].descripcion || '',
              claimedAt: new Date().toISOString(),
            }

            if (isAdminUser(foundUser)) {
              return sendJson(res, 200, {
                claimedItem,
                persisted: false,
              })
            }

            const claimedDb = readClaimedDb()
            const alreadyExists = claimedDb.reclamados.some(
              (item) =>
                item.dia === dayNumber &&
                item.username.toLowerCase() === foundUser.username.toLowerCase(),
            )

            if (!alreadyExists) {
              claimedDb.reclamados.push(claimedItem)
              claimedDb.reclamados.sort((a, b) => a.dia - b.dia)
              writeClaimedDb(claimedDb)
            }

            if (!gifts[giftIndex].reclamado) {
              gifts[giftIndex].reclamado = true
              writeGiftsJson(gifts)
            }

            const userList = claimedDb.reclamados.filter(
              (item) => item.username.toLowerCase() === foundUser.username.toLowerCase(),
            )

            return sendJson(res, 200, {
              reclamados: userList,
              claimedItem,
              persisted: true,
            })
          }

          return sendJson(res, 404, { error: 'Endpoint no encontrado.' })
        } catch {
          return sendJson(res, 500, { error: 'Error procesando la solicitud.' })
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), jsonUsersApiPlugin()],
  server: {
    watch: {
      ignored: (filePath) => {
        const normalized = path.resolve(filePath)
        return normalized === DB_PATH || normalized === CLAIMED_PATH
      },
    },
  },
})
