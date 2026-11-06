import nextEnv from "@next/env";
import { MongoClient } from "mongodb";
import { scryptSync, randomBytes } from "node:crypto";
import dns from "node:dns";
nextEnv.loadEnvConfig(process.cwd());
for (const key of ["MONGODB_URI", "ADMIN_EMAIL", "ADMIN_PASSWORD", "AUTH_SECRET"]) if (!process.env[key]) throw Error(`Missing ${key}`);
if (process.env.AUTH_SECRET.length < 32) throw Error("AUTH_SECRET must have at least 32 characters.");
if (process.env.MONGODB_URI.startsWith("mongodb+srv://")) {
  try { await dns.promises.resolveSrv("_mongodb._tcp." + new URL(process.env.MONGODB_URI).hostname); }
  catch { dns.setServers((process.env.MONGODB_DNS_SERVERS || "1.1.1.1,8.8.8.8").split(",").map(x => x.trim())); }
}
const client = new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 20000 });
try {
  await client.connect();
  const db = client.db(process.env.MONGODB_DB || "dream_alive");
  await db.collection("admins").createIndex({ email: 1 }, { unique: true });
  const salt = randomBytes(16).toString("hex");
  await db.collection("admins").updateOne({ email: process.env.ADMIN_EMAIL.trim().toLowerCase() }, { $set: { salt, passwordHash: scryptSync(process.env.ADMIN_PASSWORD, salt, 64).toString("hex"), role: "admin", updatedAt: new Date().toISOString() } }, { upsert: true });
  await db.collection("account_managers").createIndex({ email: 1 }, { unique: true });
  await db.collection("opportunities").createIndex({ id: 1 }, { unique: true });
  await db.collection("opportunities").createIndex({ status: 1, featured: -1, createdAt: -1 });
  await db.collection("platform_settings").createIndex({ key: 1 }, { unique: true });
  await db.collection("platform_settings").updateOne({ key: "dream-alive" }, { $setOnInsert: { socials: [{ name: "LinkedIn", url: "https://www.linkedin.com/company/dream-alive-network/" }] } }, { upsert: true });
  console.log("Dream Alive Network database ready. Main administrator synchronized; existing content preserved.");
} finally { await client.close(); }
