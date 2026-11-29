 
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is missing");
}
const DB_NAME = "metapowerDB";

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongoose: MongooseCache | undefined;
}

const cached: MongooseCache =
  global.mongoose ??
  (global.mongoose = {
    conn: null,
    promise: null,
  });

export default async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      dbName: DB_NAME,
    });
  }

  try {
    cached.conn = await cached.promise;

    console.log(
      "Connected Database:",
      mongoose.connection.db?.databaseName
    );

    return cached.conn;
  } catch (error) {
    cached.promise = null;
    throw error;
  }
}
