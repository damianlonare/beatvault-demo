import type { Env } from '../env';
import { path, type Lang } from '../../src/i18n/routes';

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const copy = {
  es: {
    unsubscribe: 'Darme de baja',
    privacy: 'Aviso de privacidad',
    confirm: {
      subject: (beat: string) => `Confirma tu correo para descargar "${beat}"`,
      heading: 'Confirma tu correo',
      intro: (beat: string) => `Un clic y "${beat}" es tuyo.`,
      button: 'Confirmar y descargar',
      note: 'El enlace funciona durante 24 horas. Si tú no pediste este beat, ignora este correo.',
    },
    download: {
      subject: (beat: string) => `Tu beat: "${beat}"`,
      heading: 'Tu beat está listo',
      intro: (beat: string) => `Aquí está "${beat}". Recuerda dar crédito: "Prod. by Lonare".`,
      button: 'Descargar',
      note: 'El enlace funciona durante 24 horas.',
    },
  },
  en: {
    unsubscribe: 'Unsubscribe',
    privacy: 'Privacy notice',
    confirm: {
      subject: (beat: string) => `Confirm your email to download "${beat}"`,
      heading: 'Confirm your email',
      intro: (beat: string) => `One click and "${beat}" is yours.`,
      button: 'Confirm and download',
      note: "The link works for 24 hours. If you didn't request this beat, just ignore this email.",
    },
    download: {
      subject: (beat: string) => `Your beat: "${beat}"`,
      heading: 'Your beat is ready',
      intro: (beat: string) => `Here is "${beat}". Remember to credit "Prod. by Lonare".`,
      button: 'Download',
      note: 'The link works for 24 hours.',
    },
  },
} as const;

function layout(
  env: Env,
  lang: Lang,
  opts: { heading: string; intro: string; button: string; url: string; note: string; unsubscribeUrl: string },
) {
  const c = copy[lang];
  const privacyUrl = `${env.SITE_URL}${path(lang, 'privacy')}`;
  const html = `<!doctype html><html lang="${lang}"><body style="margin:0;background:#121414;font-family:Arial,Helvetica,sans-serif;color:#e3e2e2">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px">
<tr><td style="font-size:14px;font-weight:bold;letter-spacing:2px;color:#8cebff;text-transform:uppercase">Prod By Lonare</td></tr>
<tr><td style="padding-top:16px;font-size:26px;font-weight:bold">${escape(opts.heading)}</td></tr>
<tr><td style="padding-top:12px;font-size:16px;line-height:24px;color:#bac9cd">${escape(opts.intro)}</td></tr>
<tr><td style="padding:28px 0"><a href="${opts.url}" style="display:inline-block;background:#00d4f0;color:#00363e;font-weight:bold;font-size:16px;padding:14px 24px;border-radius:8px;text-decoration:none">${escape(opts.button)}</a></td></tr>
<tr><td style="font-size:13px;line-height:20px;color:#859397">${escape(opts.note)}</td></tr>
<tr><td style="padding-top:32px;border-top:1px solid #3c494c;font-size:12px;line-height:18px;color:#859397">
Prod By Lonare · ${escape(env.CONTACT_ADDRESS)}<br>
<a href="${opts.unsubscribeUrl}" style="color:#859397">${c.unsubscribe}</a> · <a href="${privacyUrl}" style="color:#859397">${c.privacy}</a>
</td></tr></table></td></tr></table></body></html>`;
  const text = `${opts.heading}\n\n${opts.intro}\n\n${opts.button}: ${opts.url}\n\n${opts.note}\n\n--\nProd By Lonare · ${env.CONTACT_ADDRESS}\n${c.unsubscribe}: ${opts.unsubscribeUrl}`;
  return { html, text };
}

async function send(env: Env, to: string, subject: string, body: { html: string; text: string }, unsubscribeUrl: string) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.EMAIL_FROM,
      to: [to],
      subject,
      html: body.html,
      text: body.text,
      headers: { 'List-Unsubscribe': `<${unsubscribeUrl}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

export function sendConfirmEmail(env: Env, lang: Lang, to: string, beatTitle: string, confirmUrl: string, unsubscribeUrl: string) {
  const c = copy[lang].confirm;
  const body = layout(env, lang, { heading: c.heading, intro: c.intro(beatTitle), button: c.button, url: confirmUrl, note: c.note, unsubscribeUrl });
  return send(env, to, c.subject(beatTitle), body, unsubscribeUrl);
}

export function sendDownloadEmail(env: Env, lang: Lang, to: string, beatTitle: string, downloadPageUrl: string, unsubscribeUrl: string) {
  const c = copy[lang].download;
  const body = layout(env, lang, { heading: c.heading, intro: c.intro(beatTitle), button: c.button, url: downloadPageUrl, note: c.note, unsubscribeUrl });
  return send(env, to, c.subject(beatTitle), body, unsubscribeUrl);
}
