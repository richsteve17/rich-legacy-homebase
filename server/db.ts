import { eq, desc, and, like } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  blogPosts,
  streamerApplications,
  agencyMetrics,
  notificationLogs,
  familyPosts,
  supportRequests,
  BlogPost,
  StreamerApplication,
  AgencyMetric,
  User,
  FamilyPost,
  SupportRequest,
} from "../drizzle/schema";
import { hashPassword } from "./_core/password";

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

export async function getUserById(id: number): Promise<User | undefined> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getUserByEmail(email: string): Promise<User | undefined> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function createUser(user: InsertUser): Promise<void> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create user: database not available");
    return;
  }

  await db.insert(users).values(user);
}

export async function touchLastSignedIn(id: number): Promise<void> {
  const db = await getDb();
  if (!db) return;

  await db
    .update(users)
    .set({ lastSignedIn: new Date() })
    .where(eq(users.id, id));
}

export async function updateUserPassword(
  id: number,
  passwordHash: string
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(users).set({ passwordHash }).where(eq(users.id, id));
}

export async function getStreamerUsers(): Promise<User[]> {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(users)
    .where(eq(users.role, "streamer"))
    .orderBy(desc(users.createdAt));
}

/**
 * Seeds a single admin account from ADMIN_EMAIL/ADMIN_PASSWORD on first boot,
 * so the app has a usable login without any external auth provider.
 */
export async function ensureAdminSeeded(): Promise<void> {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) return;

  const existing = await getUserByEmail(email);
  if (existing) return;

  const passwordHash = await hashPassword(password);
  await createUser({ email, passwordHash, name: "Admin", role: "admin" });
  console.log(`[Auth] Seeded admin account for ${email}`);
}

// Blog post queries
export async function getBlogPosts(limit?: number, offset?: number) {
  const db = await getDb();
  if (!db) return [];
  const query = db
    .select()
    .from(blogPosts)
    .where(eq(blogPosts.published, true))
    .orderBy(desc(blogPosts.createdAt));
  if (limit) query.limit(limit);
  if (offset) query.offset(offset);
  return query;
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPost | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(blogPosts)
    .where(eq(blogPosts.slug, slug))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createBlogPost(post: typeof blogPosts.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(blogPosts).values(post);
}

export async function updateBlogPost(
  id: number,
  updates: Partial<typeof blogPosts.$inferInsert>
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(blogPosts).set(updates).where(eq(blogPosts.id, id));
}

// Streamer application queries
export async function createStreamerApplication(
  app: typeof streamerApplications.$inferInsert
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(streamerApplications).values(app);
  return result;
}

export async function getStreamerApplications(status?: string) {
  const db = await getDb();
  if (!db) return [];
  if (status) {
    return db
      .select()
      .from(streamerApplications)
      .where(eq(streamerApplications.status, status as any))
      .orderBy(desc(streamerApplications.createdAt));
  }
  return db
    .select()
    .from(streamerApplications)
    .orderBy(desc(streamerApplications.createdAt));
}

export async function getStreamerApplicationById(
  id: number
): Promise<StreamerApplication | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(streamerApplications)
    .where(eq(streamerApplications.id, id))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateStreamerApplication(
  id: number,
  updates: Partial<typeof streamerApplications.$inferInsert>
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db
    .update(streamerApplications)
    .set(updates)
    .where(eq(streamerApplications.id, id));
}

// Agency metrics queries
export async function recordAgencyMetric(
  metric: typeof agencyMetrics.$inferInsert
) {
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
export async function createNotificationLog(
  log: typeof notificationLogs.$inferInsert
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(notificationLogs).values(log);
}

export async function getPendingNotifications() {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(notificationLogs)
    .where(eq(notificationLogs.sent, false))
    .orderBy(desc(notificationLogs.createdAt));
}

// Family wall queries
export async function createFamilyPost(post: typeof familyPosts.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(familyPosts).values(post);
}

export async function getFamilyPosts(limit = 50): Promise<FamilyPost[]> {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(familyPosts)
    .orderBy(desc(familyPosts.createdAt))
    .limit(limit);
}

// Support request queries
export async function createSupportRequest(
  request: typeof supportRequests.$inferInsert
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(supportRequests).values(request);
}

export async function getSupportRequests(
  status?: "open" | "resolved"
): Promise<SupportRequest[]> {
  const db = await getDb();
  if (!db) return [];
  if (status) {
    return db
      .select()
      .from(supportRequests)
      .where(eq(supportRequests.status, status))
      .orderBy(desc(supportRequests.createdAt));
  }
  return db
    .select()
    .from(supportRequests)
    .orderBy(desc(supportRequests.createdAt));
}

export async function resolveSupportRequest(
  id: number,
  resolvedBy: number
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db
    .update(supportRequests)
    .set({ status: "resolved", resolvedAt: new Date(), resolvedBy })
    .where(eq(supportRequests.id, id));
}
