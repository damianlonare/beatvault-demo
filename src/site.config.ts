// One place for links and public settings used across pages.
// TODO before launch: fill in the real Discord invite, WhatsApp channel link and Turnstile site key.
export const site = {
  name: 'Prod By Lonare',
  producer: 'Lonare',
  credit: 'Prod. by Lonare',
  mainSite: 'https://damianlonare.com',
  links: 'https://damianlonare.com/links',
  contactEmail: 'contacto@damianlonare.com', // TODO: confirm the address you want public
  discordInvite: 'https://discord.gg/TODO',
  whatsappChannel: 'https://whatsapp.com/channel/TODO',
  turnstileSiteKey: '1x00000000000000000000AA', // Cloudflare test key: always passes. Replace with your real site key.
} as const;
