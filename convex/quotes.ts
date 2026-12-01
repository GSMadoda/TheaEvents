import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import type { Doc } from "./_generated/dataModel.d.ts";

export type QuoteStatus = "new" | "in_progress" | "quoted" | "booked" | "closed";

// Public: anyone can submit a quote request
export const submit = mutation({
  args: {
    name: v.string(),
    phone: v.string(),
    email: v.optional(v.string()),
    eventType: v.string(),
    eventDate: v.optional(v.string()),
    guestCount: v.optional(v.string()),
    budget: v.optional(v.string()),
    message: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("quoteRequests", {
      ...args,
      status: "new",
    });
    return id;
  },
});

// List all quotes, optionally filtered by status
export const list = query({
  args: {
    status: v.optional(
      v.union(
        v.literal("new"),
        v.literal("in_progress"),
        v.literal("quoted"),
        v.literal("booked"),
        v.literal("closed"),
        v.literal("all")
      )
    ),
  },
  handler: async (ctx, args): Promise<Doc<"quoteRequests">[]> => {
    const filter = args.status && args.status !== "all" ? args.status : null;
    if (filter) {
      return await ctx.db
        .query("quoteRequests")
        .withIndex("by_status", (q) => q.eq("status", filter))
        .order("desc")
        .collect();
    }
    return await ctx.db.query("quoteRequests").order("desc").collect();
  },
});

// Update status and/or notes
export const updateStatus = mutation({
  args: {
    id: v.id("quoteRequests"),
    status: v.union(
      v.literal("new"),
      v.literal("in_progress"),
      v.literal("quoted"),
      v.literal("booked"),
      v.literal("closed")
    ),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const patch: { status: QuoteStatus; notes?: string } = { status: args.status };
    if (args.notes !== undefined) patch.notes = args.notes;
    await ctx.db.patch(args.id, patch);
  },
});

// Delete a quote request
export const remove = mutation({
  args: { id: v.id("quoteRequests") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
