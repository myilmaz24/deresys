# deresys.com.tr

Astro + Cloudflare Pages. Kaynaklar: `CONTEXT.md` (doğrulanmış gerçekler),
`COPY.md` (sayfa metinleri), `DESIGN.md` (tasarım sistemi).

## Çalıştırma

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # dist/ üretir
    npm run preview

## Yapı

    src/layouts/Base.astro       sayfa iskeleti, font yüklemeleri
    src/components/              Nav, Footer, PageHead, Cta, Draft
    src/pages/                   13 sayfa
    src/styles/global.css        DESIGN.md token'ları
    src/assets/                  logo SVG'leri (PDF'den dönüştürülmüş)
    public/favicon.svg

## Kurallar

- Sayfa metinleri COPY.md'den birebir alınmıştır. Metin burada değil,
  COPY.md'de düzenlenir.
- `COPY.md`'de `[DOLDURULACAK]` olan bölümler sitede kesikli çerçeveli
  "taslak" bloğu olarak görünür. İçerik uydurulmamıştır.
- Referans, müşteri logosu, basın bahsi veya istatistik yoktur.
- Üçüncü taraf gömme yoktur. Fontlar self-host (D-08).

## Fontlar

Başlıklar Jersey 25, metin ve etiketler Ubuntu, kod Ubuntu Mono.
`@fontsource` paketlerinden self-host edilir. latin-ext alt kümesi
Türkçe glifler (ş ğ İ ı ö ü ç) için zorunludur, kaldırılmamalıdır.

## İki dil (TR / EN)

- Türkçe adresler kökte, İngilizce sayfalar `src/pages/en/` altında (`/en/...`).
- Sayfa eşleşmeleri `src/i18n/index.mjs` içindedir (hreflang ve TR|EN geçişi
  buradan beslenir). Yeni sayfa eklerken İngilizcesini ve eşleşmesini de ekleyin.
- Menü ve hizmet metinleri: `src/data/menu.en.mjs`, `src/data/services.en.mjs`.
- Yeni blog yazısı: `src/content/blog/` ve `src/content/blogEn/` içine birer dosya;
  İngilizce dosyadaki `tr:` alanı Türkçe yazının dosya adıdır.
- Patch Tuesday sayfaları `.astro` olduğu için eşleşmesi `index.mjs` içine, listesi
  `src/pages/en/blog/index.astro` içine elle eklenir.
- Sayfa stilleri `src/styles/pages/`, scriptler `src/scripts/` altında ortaktır.
