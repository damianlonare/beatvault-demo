// Registers the /descargar slash command in your Discord server (run once, and again if you change it).
// Usage:
//   DISCORD_APP_ID=... DISCORD_GUILD_ID=... DISCORD_BOT_TOKEN=... node scripts/register-discord-command.mjs

const { DISCORD_APP_ID, DISCORD_GUILD_ID, DISCORD_BOT_TOKEN } = process.env;
if (!DISCORD_APP_ID || !DISCORD_GUILD_ID || !DISCORD_BOT_TOKEN) {
  console.error('Set DISCORD_APP_ID, DISCORD_GUILD_ID and DISCORD_BOT_TOKEN first.');
  process.exit(1);
}

const commands = [
  {
    name: 'descargar',
    description: 'Recibe un enlace privado para descargar un beat gratis',
    description_localizations: { 'en-US': 'Get a private link to download a free beat', 'en-GB': 'Get a private link to download a free beat' },
    options: [
      {
        type: 3, // STRING
        name: 'beat',
        description: 'Nombre corto del beat (el final de su enlace en la web)',
        description_localizations: { 'en-US': "The beat's short name (the end of its link on the website)", 'en-GB': "The beat's short name (the end of its link on the website)" },
        required: true,
      },
    ],
  },
];

const res = await fetch(`https://discord.com/api/v10/applications/${DISCORD_APP_ID}/guilds/${DISCORD_GUILD_ID}/commands`, {
  method: 'PUT',
  headers: { Authorization: `Bot ${DISCORD_BOT_TOKEN}`, 'Content-Type': 'application/json' },
  body: JSON.stringify(commands),
});
console.log(res.status, await res.text());
