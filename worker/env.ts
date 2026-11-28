export interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  BEATS: R2Bucket;

  SITE_URL: string;
  EMAIL_FROM: string;
  CONTACT_ADDRESS: string;

  RESEND_API_KEY: string;
  TURNSTILE_SECRET: string;

  // Optional until Brevo is set up: without them, marketing sync is skipped.
  BREVO_API_KEY?: string;
  BREVO_LIST_ID?: string;

  // Optional until Discord is set up: without them, /api/discord/* answers 503.
  DISCORD_CLIENT_ID?: string;
  DISCORD_CLIENT_SECRET?: string;
  DISCORD_BOT_TOKEN?: string;
  DISCORD_GUILD_ID?: string;
  DISCORD_VERIFIED_ROLE_ID?: string;
  DISCORD_PUBLIC_KEY?: string;
}
