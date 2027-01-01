export const CLERK_PUBLISHABLE_KEY = (
  (import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string | undefined) || ""
).trim();

export const HAS_CLERK_KEY = Boolean(
  CLERK_PUBLISHABLE_KEY && /^pk_(test|live)_/.test(CLERK_PUBLISHABLE_KEY)
);

const DEFAULT_OWNER_EMAILS = [
  "jyotirmaykhare@gmail.com",
  "kharejyotirmay3@gmail.com",
  "shrikrishnajungleresort111111@gmail.com",
];

const ENV_ADMIN_EMAILS = (
  (import.meta.env.VITE_ADMIN_EMAILS as string | undefined) || ""
)
  .split(",")
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

export const OWNER_EMAILS = new Set<string>([
  ...DEFAULT_OWNER_EMAILS,
  ...ENV_ADMIN_EMAILS,
]);

export const ADMIN_ROLES = new Set<string>([
  "admin",
  "developer",
  "owner",
  "staff",
]);
