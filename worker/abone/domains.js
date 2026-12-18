// Kurumsal olmayan alan adları. Liste zamanla genişletilebilir.
// Alt alan adları da eşleşir (ör. mail.yahoo.com → yahoo.com).

export const FREE_DOMAINS = new Set([
  // Google, Microsoft, Yahoo, Apple
  'gmail.com', 'googlemail.com',
  'hotmail.com', 'hotmail.com.tr', 'hotmail.co.uk', 'hotmail.de', 'hotmail.fr', 'hotmail.it', 'hotmail.es',
  'outlook.com', 'outlook.com.tr', 'live.com', 'live.com.tr', 'msn.com', 'windowslive.com',
  'yahoo.com', 'yahoo.com.tr', 'yahoo.co.uk', 'yahoo.de', 'yahoo.fr', 'ymail.com', 'rocketmail.com',
  'icloud.com', 'me.com', 'mac.com',
  // Yandex, Mail.ru
  'yandex.com', 'yandex.com.tr', 'yandex.ru', 'ya.ru', 'mail.ru', 'bk.ru', 'inbox.ru', 'list.ru',
  // Türkiye
  'mynet.com', 'e-posta.com', 'ttmail.com', 'superonline.com', 'turk.net', 'tnn.net', 'netscape.net',
  // Gizlilik odaklı / diğer ücretsiz
  'proton.me', 'protonmail.com', 'pm.me', 'tutanota.com', 'tuta.io', 'tutamail.com',
  'gmx.com', 'gmx.net', 'gmx.de', 'web.de', 'aol.com', 'zoho.com', 'zohomail.com',
  'fastmail.com', 'hushmail.com', 'lycos.com', 'rediffmail.com', 'qq.com', '163.com', '126.com',
]);

// Tek kullanımlık / geçici posta servisleri (sık görülenler).
export const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com', 'guerrillamail.com', 'guerrillamail.net', 'sharklasers.com', 'grr.la',
  '10minutemail.com', '10minutemail.net', 'tempmail.com', 'temp-mail.org', 'temp-mail.io',
  'throwawaymail.com', 'yopmail.com', 'yopmail.fr', 'trashmail.com', 'trashmail.net',
  'getnada.com', 'nada.email', 'maildrop.cc', 'dispostable.com', 'fakeinbox.com',
  'mohmal.com', 'emailondeck.com', 'mintemail.com', 'spamgourmet.com', 'tempail.com',
  'burnermail.io', 'mailnesia.com', 'mytemp.email', 'tempinbox.com', 'discard.email',
  'moakt.com', 'anonaddy.me', 'simplelogin.com',
]);

export function blockedReason(domain) {
  const parts = domain.split('.');
  // Tam alan adı ve üst alan adlarını sırayla dene: a.b.yahoo.com → b.yahoo.com → yahoo.com
  for (let i = 0; i < parts.length - 1; i++) {
    const candidate = parts.slice(i).join('.');
    if (FREE_DOMAINS.has(candidate)) return 'free';
    if (DISPOSABLE_DOMAINS.has(candidate)) return 'disposable';
  }
  return null;
}
