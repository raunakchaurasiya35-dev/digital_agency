import "server-only";
import mongoose, { Schema } from "mongoose";

export const CONTENT_TYPES = [
  "service",
  "blog",
  "review",
  "client",
  "project",
  "faq",
  "siteContent",
] as const;

export type ContentType = (typeof CONTENT_TYPES)[number];

const AdminUserSchema = new Schema(
  {
    _id: { type: String, default: "primary-admin" },
    email: { type: String, required: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
  },
  { timestamps: true, versionKey: false },
);

const ContentRecordSchema = new Schema(
  {
    type: { type: String, enum: CONTENT_TYPES, required: true },
    slug: { type: String, required: true, trim: true, lowercase: true },
    data: { type: Schema.Types.Mixed, required: true },
    published: { type: Boolean, default: false },
  },
  { timestamps: true, versionKey: false },
);

ContentRecordSchema.index({ type: 1, slug: 1 }, { unique: true });
ContentRecordSchema.index({ type: 1, published: 1, updatedAt: -1 });

const ContentSeedSchema = new Schema(
  { _id: { type: String, required: true } },
  { versionKey: false },
);

const LoginAttemptSchema = new Schema(
  {
    _id: { type: String, required: true },
    count: { type: Number, required: true, default: 0 },
    resetAt: { type: Date, required: true },
  },
  { versionKey: false },
);
LoginAttemptSchema.index({ resetAt: 1 }, { expireAfterSeconds: 0 });

const LeadSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 40 },
    email: { type: String, trim: true, lowercase: true, maxlength: 254 },
    brandUrl: { type: String, trim: true, maxlength: 500 },
    service: { type: String, required: true, trim: true, maxlength: 120 },
    message: { type: String, trim: true, maxlength: 5000 },
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "won", "lost"],
      default: "new",
    },
  },
  { timestamps: true, versionKey: false },
);

export const AdminUser =
  mongoose.models.AdminUser ??
  mongoose.model("AdminUser", AdminUserSchema, "admin_users");
export const ContentRecord =
  mongoose.models.ContentRecord ??
  mongoose.model("ContentRecord", ContentRecordSchema, "content_records");
export const ContentSeed =
  mongoose.models.ContentSeed ??
  mongoose.model("ContentSeed", ContentSeedSchema, "content_seeds");
export const LoginAttempt =
  mongoose.models.LoginAttempt ??
  mongoose.model("LoginAttempt", LoginAttemptSchema, "admin_login_attempts");
export const Lead =
  mongoose.models.Lead ?? mongoose.model("Lead", LeadSchema, "leads");
