import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    tokenIdentifier: v.string(),
    name: v.optional(v.string()),
    email: v.optional(v.string()),
  }).index("by_token", ["tokenIdentifier"]),

  quoteRequests: defineTable({
    name: v.string(),
    phone: v.string(),
    email: v.optional(v.string()),
    eventType: v.string(),
    eventDate: v.optional(v.string()),
    guestCount: v.optional(v.string()),
    budget: v.optional(v.string()),
    message: v.optional(v.string()),
    status: v.union(
      v.literal("new"),
      v.literal("in_progress"),
      v.literal("quoted"),
      v.literal("booked"),
      v.literal("closed")
    ),
    notes: v.optional(v.string()),
  })
    .index("by_status", ["status"]),
});
