import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { getSessionCookieOptions } from "./_core/cookies";
import { verifyPassword } from "./_core/password";
import { sdk } from "./_core/sdk";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import {
  getBlogPosts,
  getBlogPostBySlug,
  createBlogPost,
  updateBlogPost,
  createStreamerApplication,
  getStreamerApplications,
  getStreamerApplicationById,
  updateStreamerApplication,
  getAgencyMetrics,
  recordAgencyMetric,
  createNotificationLog,
  getUserByEmail,
} from "./db";
import { z } from "zod";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => {
      if (!opts.ctx.user) return null;
      const { passwordHash, ...safeUser } = opts.ctx.user;
      return safeUser;
    }),
    login: publicProcedure
      .input(
        z.object({
          email: z.string().email(),
          password: z.string().min(1),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const user = await getUserByEmail(input.email);
        const valid =
          user && (await verifyPassword(input.password, user.passwordHash));

        if (!valid || !user) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Invalid email or password",
          });
        }

        const sessionToken = await sdk.createSessionToken(user.id);
        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(COOKIE_NAME, sessionToken, {
          ...cookieOptions,
          maxAge: ONE_YEAR_MS,
        });

        return { success: true } as const;
      }),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Blog router
  blog: router({
    list: publicProcedure.query(async () => {
      return await getBlogPosts(10);
    }),

    getBySlug: publicProcedure.input(z.string()).query(async ({ input }) => {
      return await getBlogPostBySlug(input);
    }),

    create: protectedProcedure
      .input(
        z.object({
          title: z.string().min(1),
          slug: z.string().min(1),
          content: z.string().min(1),
          excerpt: z.string().optional(),
          category: z.string().optional(),
          tags: z.array(z.string()).optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized");
        }
        await createBlogPost({
          title: input.title,
          slug: input.slug,
          content: input.content,
          excerpt: input.excerpt,
          category: input.category,
          tags: input.tags,
          authorId: ctx.user.id,
          published: false,
        });
        return { success: true };
      }),

    update: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          title: z.string().optional(),
          content: z.string().optional(),
          excerpt: z.string().optional(),
          published: z.boolean().optional(),
          category: z.string().optional(),
          tags: z.array(z.string()).optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized");
        }
        const { id, ...updates } = input;
        await updateBlogPost(id, updates);
        return { success: true };
      }),
  }),

  // Applications router
  applications: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1),
          email: z.string().email(),
          platform: z.string().min(1),
          platformHandle: z.string().min(1),
          followers: z.number().optional(),
          experience: z.string().optional(),
          motivation: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const result = await createStreamerApplication({
          name: input.name,
          email: input.email,
          platform: input.platform,
          platformHandle: input.platformHandle,
          followers: input.followers,
          experience: input.experience,
          motivation: input.motivation,
          status: "pending",
        });

        // Create notification for admin
        await createNotificationLog({
          type: "new_application",
          title: "New Streamer Application",
          content: `${input.name} applied to join Rich Legacy`,
          relatedEntityType: "application",
          relatedEntityId: 0,
          sent: false,
        });

        return { success: true };
      }),

    list: protectedProcedure
      .input(z.object({ status: z.string().optional() }).optional())
      .query(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized");
        }
        return await getStreamerApplications(input?.status);
      }),

    getById: protectedProcedure
      .input(z.number())
      .query(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized");
        }
        return await getStreamerApplicationById(input);
      }),

    updateStatus: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          status: z.enum(["pending", "approved", "rejected"]),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized");
        }
        await updateStreamerApplication(input.id, {
          status: input.status,
          notes: input.notes,
          reviewedBy: ctx.user.id,
          reviewedAt: new Date(),
        });
        return { success: true };
      }),
  }),

  // Metrics router
  metrics: router({
    list: protectedProcedure
      .input(z.object({ metricName: z.string().optional() }).optional())
      .query(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized");
        }
        return await getAgencyMetrics(input?.metricName, 100);
      }),

    record: protectedProcedure
      .input(
        z.object({
          metricName: z.string().min(1),
          value: z.number(),
          period: z.string().optional(),
          source: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized");
        }
        await recordAgencyMetric({
          metricName: input.metricName,
          value: input.value.toString(),
          period: input.period,
          source: input.source,
        });
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
