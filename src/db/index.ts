import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import * as schema from "./schema.js";

// Uses a local file for the SQLite database
const sqlite = new Database("sqlite.db");

export const db = drizzle(sqlite, { schema });
