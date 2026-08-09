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