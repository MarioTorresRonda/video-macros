import sqlite3 from 'sqlite3'
import { open } from 'sqlite'

// you would have to import / invoke this in another file
export async function openDB() {
  return open({
    filename: '/etc/matoro/videoEncoder.db',
    driver: sqlite3.Database
  })
}

export async function readDB( db, query ) {
  return await db.all(query);
}

export async function createDB(db) {
  await db.exec(`CREATE TABLE IF NOT EXISTS videos (id TEXT, format TEXT, fields TEXT, fullName TEXT );`);
}

export async function getOldVideos(db) {
  const result = await readDB(db, 'SELECT fullName, format FROM videos;');
  return result.map(row => `${row.fullName}■${row.format}`);
}

export async function updateVideoFormat(db, id, formatName, fullName) {
  await db.exec(`UPDATE videos SET format = '${formatName}', fullName = '${fullName}' WHERE id = '${id}'`);
}

export async function getVideoById(db, id) {
  const result = await readDB(db, `SELECT id, format, fields, fullName FROM videos WHERE id = '${id}';`);
  return result.length === 1 ? result[0] : null;
}