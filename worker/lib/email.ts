import type { Env } from '../env';

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function layout(env: Env, opts: { heading: string; intro: string; button: string; url: string; note: string; unsubscribeUrl: string }) {
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#121414;font-family:Arial,Helvetica,sans-serif;color:#e3e2e2">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px">
<tr><td style="font-size:14px;font-weight:bold;letter-spacing:2px;color:#8cebff;text-transform:uppercase">Prod By Lonare</td></tr>
<tr><td style="padding-top:16px;font-size:26px;font-weight:bold">${escape(opts.heading)}</td></tr>
<tr><td style="padding-top:12px;font-size:16px;line-height:24px;color:#bac9cd">${escape(opts.intro)}</td></tr>
<tr><td style="padding:28px 0"><a href="${opts.url}" style="display:inline-block;background:#00d4f0;color:#00363e;font-weight:bold;font-size:16px;padding:14px 24px;border-radius:8px;text-decoration:none">${escape(opts.button)}</a></td></tr>
<tr><td style="font-size:13px;line-height:20px;color:#859397">${escape(opts.note)}</td></tr>
<tr><td style="padding-top:32px;border-top:1px solid #3c494c;font-size:12px;line-height:18px;color:#859397">
Prod By Lonare · ${escape(env.CONTACT_ADDRESS)}<br>
<a href="${opts.unsubscribeUrl}" style="color:#859397">Darme de baja</a> · <a href="${env.SITE_URL}/aviso-de-privacidad/" style="color:#859397">Aviso de privacidad</a>
</td></tr></table></td></tr></table></body></html>`;
  const text = `${opts.heading}\n\n${opts.intro}\n\n${opts.button}: ${opts.url}\n\n${opts.note}\n\n--\nProd By Lonare · ${env.CONTACT_ADDRESS}\nDarme de baja: ${opts.unsubscribeUrl}`;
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
      headers: { 'List-Unsubscribe': `<${unsubscribeUrl}>` },
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

export function sendConfirmEmail(env: Env, to: string, beatTitle: string, confirmUrl: string, unsubscribeUrl: string) {
  const body = layout(env, {
    heading: 'Confirma tu correo',
    intro: `Un clic y "${beatTitle}" es tuyo.`,
    button: 'Confirmar y descargar',
    url: confirmUrl,
    note: 'El enlace funciona durante 24 horas. Si tú no pediste este beat, ignora este correo.',
    unsubscribeUrl,
  });
  return send(env, to, `Confirma tu correo para descargar "${beatTitle}"`, body, unsubscribeUrl);
}

export function sendDownloadEmail(env: Env, to: string, beatTitle: string, downloadPageUrl: string, unsubscribeUrl: string) {
  const body = layout(env, {
    heading: 'Tu beat está listo',
    intro: `Aquí está "${beatTitle}". Recuerda dar crédito: "Prod. by Lonare".`,
    button: 'Descargar',
    url: downloadPageUrl,
    note: 'El enlace funciona durante 24 horas.',
    unsubscribeUrl,
  });
  return send(env, to, `Tu beat: "${beatTitle}"`, body, unsubscribeUrl);
}
