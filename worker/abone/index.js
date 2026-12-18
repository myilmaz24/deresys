// Cloudflare Worker — blog bülteni aboneliği.
// Rota: deresys.com.tr/api/abone  (aynı origin, CSP değişmez)
//
// Akış: kontrol (yöntem, origin, honeypot, biçim, alan adı, MX) → Selzy subscribe
// (double_optin=0: kişiye onay e-postası gider, abonelik onayla tamamlanır).
//
// Secret'lar (wrangler secret put): SELZY_API_KEY, SELZY_LIST_ID
// Değişken (wrangler.toml):         ALLOWED_ORIGIN

import { blockedReason } from './domains.js';

const SELZY_URL = 'https://api.selzy.com/en/api/subscribe?format=json';
const DOH_URL = 'https://cloudflare-dns.com/dns-query';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(body, status = 200, origin = '') {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...(origin ? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' } : {}),
    },
  });
}

// Alan adının posta alabildiğini doğrula (MX, yoksa A/AAAA — RFC 5321 örtük MX).
async function hasMailRecords(domain, fetchFn) {
  async function query(type) {
    const res = await fetchFn(`${DOH_URL}?name=${encodeURIComponent(domain)}&type=${type}`, {
      headers: { Accept: 'application/dns-json' },
    });
    if (!res.ok) throw new Error(`DoH ${res.status}`);
    const data = await res.json();
    return data.Status === 0 && Array.isArray(data.Answer) && data.Answer.length > 0;
  }
  if (await query('MX')) return true;
  return (await query('A')) || (await query('AAAA'));
}

export async function handle(request, env, fetchFn = fetch) {
  const origin = env.ALLOWED_ORIGIN || 'https://deresys.com.tr';

  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        Vary: 'Origin',
      },
    });
  }
  if (request.method !== 'POST') return json({ ok: false, message: 'Yöntem desteklenmiyor.' }, 405);

  // Sadece kendi sitemizden gelen istekler.
  const reqOrigin = request.headers.get('Origin');
  if (reqOrigin !== origin) return json({ ok: false, message: 'İstek reddedildi.' }, 403);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, message: 'Geçersiz istek.' }, 400, origin);
  }

  // Honeypot: botlar doldurur. Sessizce başarılı gibi dön, Selzy'ye gönderme.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return json({ ok: true, message: 'Onay bağlantısı e-postanıza gönderildi.' }, 200, origin);
  }

  const email = String(body.email || '').trim().toLowerCase();
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return json({ ok: false, message: 'Geçerli bir e-posta adresi girin.' }, 400, origin);
  }
  const domain = email.split('@')[1];

  const reason = blockedReason(domain);
  if (reason === 'free') {
    return json({ ok: false, message: 'Lütfen kurumsal e-posta adresinizi kullanın. Gmail, Hotmail gibi ücretsiz adresler kabul edilmiyor.' }, 422, origin);
  }
  if (reason === 'disposable') {
    return json({ ok: false, message: 'Geçici e-posta adresleri kabul edilmiyor. Lütfen kurumsal adresinizi kullanın.' }, 422, origin);
  }

  try {
    if (!(await hasMailRecords(domain, fetchFn))) {
      return json({ ok: false, message: 'Bu alan adı e-posta alamıyor görünüyor. Adresi kontrol edin.' }, 422, origin);
    }
  } catch {
    // DNS servisine ulaşılamazsa kullanıcıyı bloklama; onay e-postası zaten doğrulama yapar.
  }

  // Selzy: API anahtarı URL'de değil, POST gövdesinde gider.
  const form = new URLSearchParams({
    api_key: env.SELZY_API_KEY,
    list_ids: env.SELZY_LIST_ID,
    'fields[email]': email,
    tags: 'blog-abone',
    double_optin: '0',
    overwrite: '0',
  });

  let result;
  try {
    const res = await fetchFn(SELZY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form,
    });
    result = await res.json();
  } catch {
    return json({ ok: false, message: 'Abonelik servisine ulaşılamadı. Lütfen daha sonra tekrar deneyin.' }, 502, origin);
  }

  if (result && result.result) {
    return json({ ok: true, message: 'Onay bağlantısı e-postanıza gönderildi. Aboneliği tamamlamak için bağlantıya tıklayın.' }, 200, origin);
  }
  // Sunucu tarafı ayrıntıyı kullanıcıya sızdırma; yalnızca genel mesaj.
  console.error('Selzy hata:', result && (result.code || result.error));
  return json({ ok: false, message: 'Abonelik tamamlanamadı. Lütfen daha sonra tekrar deneyin.' }, 502, origin);
}

export default {
  fetch: (request, env) => handle(request, env),
};
