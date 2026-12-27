// Dil altyapısı. Türkçe kökte, İngilizce /en/ altındadır.
// Yeni sayfa eklerken buraya [TR, EN] çifti ekleyin; dil geçişi ve hreflang buradan beslenir.
// Markdown blog yazıları için çift eklemeye gerek yok: İngilizce dosyadaki `tr` alanı yeterli.
import { getCollection } from 'astro:content';

const solutionPages = [
  ['ai-soc', 'ai-soc'],
  ['incident-response', 'incident-response'],
  ['olay-mudahalesi', 'incident-readiness'],
  ['olay-mudahale-egitimi', 'incident-response-training'],
  ['olgunluk-programi', 'maturity-program'],
  ['soc-danismanligi', 'soc-consulting'],
  ['vciso', 'vciso'],
  ['yz-guvenlik-danismanligi', 'ai-security-consulting'],
  ['yz-soc-danismanligi', 'ai-soc-consulting'],
  ['siem', 'siem'],
  ['soar-otomasyon', 'soar-automation'],
  ['mss', 'mss'],
  ['tespit-muhendisligi', 'detection-engineering'],
  ['soc-kurulum-entegrasyon', 'soc-deployment-integration'],
  ['edr-ndr', 'edr-ndr'],
  ['av-uc-nokta-koruma', 'endpoint-protection'],
  ['tehdit-avciligi-compromise-assessment', 'threat-hunting-compromise-assessment'],
  ['ics-fusion', 'ics-fusion'],
];

const staticPairs = [
  ['/', '/en'],
  ['/cozumler', '/en/solutions'],
  ...solutionPages.map(([tr, en]) => [`/cozumler/${tr}`, `/en/solutions/${en}`]),
  ['/hotline', '/en/hotline'],
  ['/hakkinda', '/en/about'],
  ['/iletisim', '/en/contact'],
  ['/kariyer', '/en/careers'],
  ['/kvkk', '/en/privacy'],
  ['/urunler', '/en/products'],
  ['/blog', '/en/blog'],
  ...['agustos:august', 'eylul:september', 'ekim:october', 'aralik:december'].map((m) => {
    const [tr, en] = m.split(':');
    return [`/blog/patch-tuesday-${tr}-2026`, `/en/blog/patch-tuesday-${en}-2026`];
  }),
];

const norm = (p) => p.replace(/\/$/, '') || '/';
const slash = (p) => (p === '/' ? p : `${p}/`);

export const isEnglish = (pathname) => norm(pathname) === '/en' || pathname.startsWith('/en/');

// Sayfanın iki dildeki adresi; karşılığı yoksa null.
export async function alternates(pathname) {
  const path = norm(pathname);
  const posts = await getCollection('blogEn', ({ data }) => !data.draft);
  const pairs = [...staticPairs, ...posts.map((p) => [`/blog/${p.data.tr}`, `/en/blog/${p.slug}`])];
  const pair = pairs.find(([tr, en]) => tr === path || en === path);
  return pair ? { tr: slash(pair[0]), en: slash(pair[1]) } : null;
}

export const formatDate = (date, en) =>
  new Intl.DateTimeFormat(en ? 'en-GB' : 'tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
