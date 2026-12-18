// Çalıştır: node worker/abone/test.mjs
import assert from 'node:assert/strict';
import { handle } from './index.js';

const env = { SELZY_API_KEY: 'test-key', SELZY_LIST_ID: '123', ALLOWED_ORIGIN: 'https://deresys.com.tr' };

function req(body, { origin = 'https://deresys.com.tr', method = 'POST' } = {}) {
  return new Request('https://deresys.com.tr/api/abone', {
    method,
    headers: { 'Content-Type': 'application/json', ...(origin ? { Origin: origin } : {}) },
    body: method === 'POST' ? JSON.stringify(body) : undefined,
  });
}

// Sahte fetch: DoH ve Selzy.
let selzyCalls = [];
function makeFetch({ mx = true, selzy = { result: { person_id: 1 } } } = {}) {
  return async (url, init) => {
    url = String(url);
    if (url.startsWith('https://cloudflare-dns.com')) {
      const type = new URL(url).searchParams.get('type');
      const ok = type === 'MX' && mx;
      return new Response(JSON.stringify({ Status: ok ? 0 : 3, Answer: ok ? [{ data: '10 mx.example.com.' }] : undefined }), { status: 200 });
    }
    if (url.startsWith('https://api.selzy.com')) {
      selzyCalls.push({ url, body: String(init.body) });
      return new Response(JSON.stringify(selzy), { status: 200 });
    }
    throw new Error('beklenmeyen istek ' + url);
  };
}

async function run(name, fn) {
  selzyCalls = [];
  await fn();
  console.log('ok  -', name);
}

await run('kurumsal adres Selzy’ye gider', async () => {
  const res = await handle(req({ email: 'Ali.Veli@Firma.com.tr' }), env, makeFetch());
  assert.equal(res.status, 200);
  assert.equal((await res.json()).ok, true);
  assert.equal(selzyCalls.length, 1);
  const body = new URLSearchParams(selzyCalls[0].body);
  assert.equal(body.get('fields[email]'), 'ali.veli@firma.com.tr');
  assert.equal(body.get('double_optin'), '0');
  assert.equal(body.get('list_ids'), '123');
  assert.ok(!selzyCalls[0].url.includes('test-key'), 'API anahtarı URL’de olmamalı');
});

for (const addr of ['a@gmail.com', 'a@hotmail.com.tr', 'a@mail.yahoo.com', 'a@yandex.com', 'a@mynet.com', 'a@icloud.com', 'a@GMAIL.COM']) {
  await run(`ücretsiz reddedilir: ${addr}`, async () => {
    const res = await handle(req({ email: addr }), env, makeFetch());
    assert.equal(res.status, 422);
    assert.equal(selzyCalls.length, 0);
  });
}

await run('tek kullanımlık reddedilir', async () => {
  const res = await handle(req({ email: 'a@mailinator.com' }), env, makeFetch());
  assert.equal(res.status, 422);
  assert.equal(selzyCalls.length, 0);
});

await run('MX/A kaydı olmayan alan adı reddedilir', async () => {
  const res = await handle(req({ email: 'a@yok-boyle-bir-alan.com' }), env, makeFetch({ mx: false }));
  assert.equal(res.status, 422);
  assert.equal(selzyCalls.length, 0);
});

await run('geçersiz biçim', async () => {
  const res = await handle(req({ email: 'abc' }), env, makeFetch());
  assert.equal(res.status, 400);
});

await run('yanlış origin 403', async () => {
  const res = await handle(req({ email: 'a@firma.com' }, { origin: 'https://evil.example' }), env, makeFetch());
  assert.equal(res.status, 403);
  assert.equal(selzyCalls.length, 0);
});

await run('Origin yok 403', async () => {
  const res = await handle(req({ email: 'a@firma.com' }, { origin: null }), env, makeFetch());
  assert.equal(res.status, 403);
});

await run('GET 405', async () => {
  const res = await handle(req(null, { method: 'GET' }), env, makeFetch());
  assert.equal(res.status, 405);
});

await run('honeypot dolu: Selzy çağrılmaz', async () => {
  const res = await handle(req({ email: 'a@firma.com', website: 'http://spam' }), env, makeFetch());
  assert.equal(res.status, 200);
  assert.equal(selzyCalls.length, 0);
});

await run('Selzy hata dönerse 502 ve ayrıntı sızmaz', async () => {
  const res = await handle(req({ email: 'a@firma.com' }), env, makeFetch({ selzy: { error: 'secret detail', code: 'invalid_api_key' } }));
  assert.equal(res.status, 502);
  const text = JSON.stringify(await res.json());
  assert.ok(!text.includes('invalid_api_key') && !text.includes('secret detail'));
});

console.log('Tüm testler geçti.');
