import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config();

const dbPath = path.join(process.cwd(), "data", "local-db.json");
const collections = ["users", "jobs", "applications", "recruiters"];

const clone = (value) => JSON.parse(JSON.stringify(value));

const createId = () => crypto.randomBytes(12).toString("hex");

const normalizeDoc = (doc) => {
  const data = clone(doc);
  if (!data._id) {
    data._id = createId();
  }
  return data;
};

const ensureDb = async () => {
  await fs.mkdir(path.dirname(dbPath), { recursive: true });

  try {
    await fs.access(dbPath);
  } catch {
    const initialDb = collections.reduce((db, collection) => {
      db[collection] = [];
      return db;
    }, {});

    await fs.writeFile(dbPath, JSON.stringify(initialDb, null, 2));
  }
};

const readDb = async () => {
  await ensureDb();
  const rawDb = await fs.readFile(dbPath, "utf8");
  const db = JSON.parse(rawDb || "{}");

  for (const collection of collections) {
    if (!Array.isArray(db[collection])) {
      db[collection] = [];
    }
  }

  return db;
};

const writeDb = async (db) => {
  await ensureDb();
  await fs.writeFile(dbPath, JSON.stringify(db, null, 2));
};

const matchesFilter = (doc, filter) => {
  return Object.entries(filter).every(([key, value]) => doc[key] === value);
};

const applyUpdate = (doc, update) => {
  const next = clone(doc);

  if (update.$push) {
    for (const [key, value] of Object.entries(update.$push)) {
      if (!Array.isArray(next[key])) {
        next[key] = [];
      }
      next[key].push(value);
    }
  }

  for (const [key, value] of Object.entries(update)) {
    if (key.startsWith("$") || value === undefined) {
      continue;
    }
    next[key] = value;
  }

  return next;
};

const createLocalModel = (collectionName) => {
  return class LocalModel {
    constructor(data = {}) {
      Object.assign(this, normalizeDoc(data));
    }

    static async find() {
      const db = await readDb();
      return clone(db[collectionName]);
    }

    static async findById(id) {
      if (!id) {
        return null;
      }

      const db = await readDb();
      const doc = db[collectionName].find((item) => String(item._id) === String(id));
      return doc ? new LocalModel(doc) : null;
    }

    static async findOne(filter = {}) {
      const db = await readDb();
      const doc = db[collectionName].find((item) => matchesFilter(item, filter));
      return doc ? new LocalModel(doc) : null;
    }

    static async findByIdAndDelete(id) {
      const db = await readDb();
      const index = db[collectionName].findIndex((item) => String(item._id) === String(id));

      if (index === -1) {
        return null;
      }

      const [deleted] = db[collectionName].splice(index, 1);
      await writeDb(db);
      return new LocalModel(deleted);
    }

    static async findByIdAndUpdate(id, update = {}) {
      const db = await readDb();
      const index = db[collectionName].findIndex((item) => String(item._id) === String(id));

      if (index === -1) {
        return null;
      }

      db[collectionName][index] = applyUpdate(db[collectionName][index], update);
      await writeDb(db);
      return new LocalModel(db[collectionName][index]);
    }

    async save() {
      const db = await readDb();
      const doc = normalizeDoc(this);
      const index = db[collectionName].findIndex((item) => String(item._id) === String(doc._id));

      if (index === -1) {
        db[collectionName].push(doc);
      } else {
        db[collectionName][index] = doc;
      }

      await writeDb(db);
      Object.assign(this, doc);
      return this;
    }
  };
};

export default createLocalModel;
