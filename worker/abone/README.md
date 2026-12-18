# abone — blog bülteni aboneliği (Cloudflare Worker)

Blog formundan gelen e-postayı doğrular ve Selzy listesine ekler. Rota: `deresys.com.tr/api/abone`.

## Ne yapar

1. Yalnızca `https://deresys.com.tr` origin'inden gelen POST isteklerini kabul eder.
2. Honeypot alanı doluysa sessizce yok sayar.
3. E-posta biçimini kontrol eder; ücretsiz sağlayıcıları (Gmail, Hotmail, Outlook, Yahoo, Yandex, iCloud, Mynet, Proton vb.) ve tek kullanımlık servisleri reddeder (`domains.js`).
4. Alan adının MX (yoksa A/AAAA) kaydı olduğunu Cloudflare DNS-over-HTTPS ile doğrular.
5. Selzy `subscribe` metodunu `double_optin=0` ile çağırır: kişiye onay e-postası gider, abonelik onayla tamamlanır.

## Kurulum (bir kez)

```powershell
cd D:\Deresys\web\deployment\deresys-site\worker\abone
npx wrangler login
npx wrangler secret put SELZY_API_KEY     # Selzy > Hesap > API
npx wrangler secret put SELZY_LIST_ID     # Selzy listesinin sayısal ID'si
npx wrangler deploy
```

- `deresys.com.tr` Cloudflare'de proxied (turuncu bulut) olmalı; rota `wrangler.toml` içinde tanımlı.
- API anahtarı ve liste ID'si repoya yazılmaz, yalnızca Worker secret olarak durur.
- Liste ID'si: Selzy'de Kişiler > Listeler. Selzy'de listeye ait "onay e-postası" metnini Türkçe ve Deresys imzasıyla düzenleyin.

## Test

```
node worker/abone/test.mjs
```

Canlıda deneme: kurumsal bir adresle form doldurun; onay e-postası gelmeli. `@gmail.com` ile deneyince reddedilmeli.

## Bakım

- Reddedilen alan adı listesi `domains.js` içinde; yeni bir ücretsiz sağlayıcı sızarsa oraya ekleyip `wrangler deploy` yapın.
- Kötüye kullanım olursa Cloudflare'de `/api/abone` için WAF rate limiting kuralı ekleyin (ör. IP başına dakikada 5 istek).
- Tarayıcıdaki liste (`BlogAbonelik.astro`) yalnızca hızlı geri bildirim içindir; asıl kural Worker'dadır.
