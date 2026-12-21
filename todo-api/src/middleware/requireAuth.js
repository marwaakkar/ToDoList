import jwt from 'jsonwebtoken'
import { config } from '../config.js'

// Laisse passer la requête seulement si l'en-tête Authorization contient un jeton valide
export function requireAuth(req, res, next) {
  const [scheme, token] = (req.headers.authorization ?? '').split(' ')

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Non connecté' })
  }

  try {
    const payload = jwt.verify(token, config.jwtSecret, { algorithms: ['HS256'] })
    req.userId = Number(payload.sub)
    next()
  } catch {
    res.status(401).json({ message: 'Session expirée ou invalide' })
  }
}