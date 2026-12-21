const jwtSecret = process.env.JWT_SECRET

if (!jwtSecret || jwtSecret.length < 32) {
  throw new Error('JWT_SECRET manquant ou trop court (32 caractères minimum)')
}

export const config = {
  jwtSecret,
  jwtExpiresIn: '7d',
  allowedOrigins: (process.env.CLIENT_URL ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
}