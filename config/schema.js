import { boolean, integer, json, pgTable, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  subscriptionId: varchar("subscriptionId"),
});

export const courseTable = pgTable("courses", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  cid: varchar("cid").notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  description: varchar("description"),
  noOfChapters: integer("noOfChapters").notNull(),
  includeVideo: boolean("includeVideo").default(false),
  level: varchar("level").notNull(),
  category: varchar("category"),
  courseJson: json("courseJson"),
  bannerImageUrl : varchar("bannerImageUrl").default(''),
  courseContent : json().default({}),
  userEmail: varchar("userEmail")
    .notNull()
    .references(() => usersTable.email),
});

export const enrollCourseTable = pgTable("enrollCourse", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  cid: varchar("cid").references(() => courseTable.cid), // ✅ FK works fine
  userEmail: varchar("userEmail").references(() => usersTable.email),
  completedChapters: json(),
});
