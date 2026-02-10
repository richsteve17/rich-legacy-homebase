import { eq, desc, and, like } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, blogPosts, streamerApplications, agencyMetrics, notificationLogs, BlogPost, StreamerApplication, AgencyMetric } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Blog post queries
export async function getBlogPosts(limit?: number, offset?: number) {
  const db = await getDb();
  if (!db) return [];
  const query = db.select().from(blogPosts).where(eq(blogPosts.published, true)).orderBy(desc(blogPosts.createdAt));
  if (limit) query.limit(limit);
  if (offset) query.offset(offset);
  return query;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createBlogPost(post: typeof blogPosts.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(blogPosts).values(post);
}

export async function updateBlogPost(id: number, updates: Partial<typeof blogPosts.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(blogPosts).set(updates).where(eq(blogPosts.id, id));
}

// Streamer application queries
export async function createStreamerApplication(app: typeof streamerApplications.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(streamerApplications).values(app);
  return result;
}

export async function getStreamerApplications(status?: string) {
  const db = await getDb();
  if (!db) return [];
  if (status) {
    return db.select().from(streamerApplications).where(eq(streamerApplications.status, status as any)).orderBy(desc(streamerApplications.createdAt));
  }
  return db.select().from(streamerApplications).orderBy(desc(streamerApplications.createdAt));
}

export async function getStreamerApplicationById(id: number): Promise<StreamerApplication | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(streamerApplications).where(eq(streamerApplications.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateStreamerApplication(id: number, updates: Partial<typeof streamerApplications.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(streamerApplications).set(updates).where(eq(streamerApplications.id, id));
}

// Agency metrics queries
export async function recordAgencyMetric(metric: typeof agencyMetrics.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(agencyMetrics).values(metric);
}

export async function getAgencyMetrics(metricName?: string, limit?: number) {
  const db = await getDb();
  if (!db) return [];
  let query: any = db.select().from(agencyMetrics);
  if (metricName) {
    query = query.where(eq(agencyMetrics.metricName, metricName));
  }
  query = query.orderBy(desc(agencyMetrics.recordedAt));
  if (limit) query = query.limit(limit);
  return query;
}

// Notification log queries
export async function createNotificationLog(log: typeof notificationLogs.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(notificationLogs).values(log);
}

export async function getPendingNotifications() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(notificationLogs).where(eq(notificationLogs.sent, false)).orderBy(desc(notificationLogs.createdAt));
}
