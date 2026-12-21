import { readFile } from 'node:fs/promises'
import mysql from 'mysql2/promise'

const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, DB_SSL } = process.env
const schema = await readFile(new URL('./schema.sql', import.meta.url), 'utf8')

let connection

try {
  // Connexion sans base : on la crée d'abord si elle n'existe pas
  connection = await mysql.createConnection({
    host: DB_HOST,
    port: Number(DB_PORT),
    user: DB_USER,
    password: DB_PASSWORD,
    multipleStatements: true,
    ssl: DB_SSL === 'true' ? { minVersion: 'TLSv1.2', rejectUnauthorized: true } : undefined,
  })

  await connection.query('CREATE DATABASE IF NOT EXISTS ?? CHARACTER SET utf8mb4', [DB_NAME])
  await connection.query('USE ??', [DB_NAME])
  await connection.query(schema)

  console.log(`Base « ${DB_NAME} » prête : tables users et tasks créées.`)
} catch (error) {
  console.error('Erreur :', error.message)
  process.exitCode = 1
} finally {
  if (connection) await connection.end()
}