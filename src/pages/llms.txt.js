// llms.txt derleme sırasında menü ve blogdan üretilir, elle güncelleme gerekmez.
import { getCollection } from 'astro:content';
import { solutions } from '../data/menu.mjs';

export async function GET({ site }) {
  const link = (title, path) => `- [${title}](${new URL(path.replace(/\/?$/, '/'), site)})`;
  const groups = solutions
    .filter((g) => g.id !== 'teknoloji')
    .map((g) => {
      const seen = new Set();
      const items = g.items
        .map((it) => ({ ...it, href: it.href.split('#')[0] }))
        .filter((it) => !seen.has(it.href) && seen.add(it.href));
      return `## ${g.title}\n${items.map((it) => link(it.title, it.href)).join('\n')}`;
    });
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate - a.data.pubDate)
    .map((p) => link(p.data.title, `/blog/${p.slug}`));

  const body = [
    '# Deresys Siber Güvenlik',
    "> Deresys Siber Güvenlik ve Teknoloji Ltd. Şti., 2026 yılında Ankara'da kurulmuş bir siber güvenlik şirketidir. Danışmanlık, mühendislik ve özel güvenlik servisleri verir.",
    ...groups,
    `## Olay müdahalesi\n${link('7/24 Olay Müdahale Hattı', '/hotline')}: 0552 123 89 56. Abonelik şartı yok, olay başı ücret.\n${link('Incident Response', '/cozumler/incident-response')}: fidye yazılımı, hesap ele geçirme, sunucu ve uç nokta ihlali, veri sızıntısı olaylarında triyaj, delil toplama, kontrol altına alma, temizleme ve raporlama.`,
    `## Operasyonel hizmet\n${link('Deresys AI SOC', '/cozumler/ai-soc')}: L1 triyajı Priam AVA ile otonom yürütülen; doğrulama, müdahale ve karar yetkisi Deresys ekibinde kalan SOC işletim modeli. Deresys ekibi mesai içinde (09:00-18:00) çalışır; mesai dışında gerekli durumlarda eskalasyon yapılır.`,
    `## Blog\n${posts.join('\n')}`,
    `## Kurumsal\n${link('Hakkında', '/hakkinda')}\n${link('İletişim', '/iletisim')}`,
    `## English\n${link('Home', '/en')}\n${link('Solutions', '/en/solutions')}\n${link('24/7 Incident Response Line', '/en/hotline')}\n${link('Incident Response', '/en/solutions/incident-response')}\n${link('Deresys AI SOC', '/en/solutions/ai-soc')}\n${link('Blog', '/en/blog')}\n${link('Contact', '/en/contact')}`,
  ].join('\n\n');

  return new Response('\uFEFF' + body + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
