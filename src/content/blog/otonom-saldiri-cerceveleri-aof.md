---
title: "Otonom Saldırı Çerçeveleri (Agentic Offensive Frameworks)"
description: "CISA'nın 30 Kasım 2026 tarihli uyarısı ışığında ARTEX, Cairn, PentAGI, HexStrike ve Cyber Strike AI gibi otonom saldırı çerçevelerinin saldırı hızını nasıl değiştirdiği; saldırı yüzeyi, tespit ve olay müdahale için somut öneriler."
pubDate: 2026-12-07
author: "DERESYS"
tags: ["Tehdit İstihbaratı"]
image: "/blog/otonom-saldiri-cerceveleri-aof/cover.png"
imageAlt: "Merkezdeki parlayan yapay zekâ çekirdeğinden kurumlara ve kırık kalkanlara uzanan otonom saldırı akışlarını gösteren grafik"
---

Siber saldırganlar artık klasik sızma testi araçlarının yanında, kendi kendine karar verebilen ve operasyonu ilerletebilen yapay zekâ ajanlarını kullanıyor. Yani işin savunmasından önce saldırı tarafı otonom oldu diyebiliriz.

CISA'nın 30 Kasım 2026 tarihli uyarısı, bu dönüşümün hangi boyutlara ulaştığını ve savunma tarafının neden acilen uyum sağlaması gerektiğini net biçimde ortaya koyuyor.

## Agentic Offensive Framework (AOF) Tam Olarak Nedir?

AOF'ler, büyük dil modeli (LLM) tabanlı ve saldırı zincirinin büyük bölümünü otonom şekilde yürüten araç setleridir. CISA'nın tanımına göre bu çerçeveler, "süper zekâ (SI) ajanları" kullanarak keşiften istismara kadar birçok aşamayı insan müdahalesi olmadan gerçekleştirebiliyor.

Uyarıda isimleri geçen başlıca AOF'ler şunlar:

- **ARTEX** — FBI'ın ayrı bir Flash raporuyla da ele aldığı otonom sızma testi çerçevesi.

- **Cairn**

- **PentAGI**

- **HexStrike**

- **Cyber Strike AI**

Bu araçların ortak noktası, saldırı sürecini hızlandırıp ölçeklendirmesi. CISA özellikle şunu vurguluyor: AOF'ler saldırganların kullandığı taktik, teknik ve prosedürleri (TTP) veya hedef aldıkları zafiyet türlerini değiştirmiyor. Değişen şey, aynı anda kaç kuruma, ne hızla ve kaç farklı saldırı yolundan ulaşılabildiği. Ve elbette tüm bunları yaparken ortaya çıkan maliyet/fayda ekseni.

## CISA Bu Uyarıyı Neden Şimdi Yayımladı?

CISA, Kasım 2026 itibarıyla ABD'de AOF kaynaklı çok sayıda gerçek olaya müdahale ettiğini açıkladı; bu uyarı teorik bir risk değil, sahada gözlemlenen bir tehdit tablosuna dayandığı söylenebilir.

Etkilenen sektörler oldukça geniş:

- Federal sivil yürütme kurumları (FCEB)

- Eyalet, yerel ve bölgesel (SLTT) yönetimler

- Kritik altyapı işletmeleri

Uyarı ayrıca Kanada Siber Güvenlik Merkezi'nin (Cyber Centre) katkısıyla hazırlanmış; bu da konunun tek ülkeyle sınırlı olmadığını, uluslararası bir eşgüdümle ele alındığını gösteriyor. Benzer şekilde Birleşik Krallık'ın NCSC'si ve Google ile Microsoft da kendi tehdit istihbaratı yayınlarında aynı aktör ve araç ailesine dikkat çekmiş durumda.

## AOF'ler Saldırı Hızını Nasıl Değiştiriyor?

Otomasyonun en büyük etkisi, bir saldırganın aynı anda yürütebileceği kampanya sayısında ve her kampanyanın tamamlanma süresinde görülüyor. Geleneksel bir sızma testi veya APT operasyonunda keşif, zafiyet tespiti, istismar ve yanal hareket aşamaları insan operatörlerin manuel çabasıyla günler, hatta haftalar sürebiliyordu.

AOF destekli bir operasyonda bu aşamalar SI ajanları tarafından paralel ve sürekli biçimde yürütülebiliyor. Bunun pratik sonuçları:

- Daha fazla kurum aynı anda hedef alınabiliyor.

- Farklı saldırı yolları (attack path) eş zamanlı deneniyor.

- Zafiyetin kamuya açıklanması ile istismar edilmesi arasındaki süre kısalıyor.

Tabii burada belki de "bağımsız araştırmacı"larımızın belki araştırması gereken konu saldırıların kendisinden çok bizim hala çözemediğimiz token maliyetleri olabilir.

Sonuç olarak "zafiyet yeni çıktı, bir ara yama yaparız" varsayımı artık çok daha riskli; saldırı yüzeyindeki her gecikme, otomasyon sayesinde çok daha hızlı fark edilip sömürülebiliyor.

## Kurumlar Saldırı Yüzeyini Nasıl Küçültmeli?

CISA'nın önerilerinin ilk bloğu, saldırganın eline geçecek fırsatı baştan azaltmaya odaklanıyor. Buradaki mantık basit: AOF'ler ne kadar hızlı çalışırsa çalışsın, ortada istismar edilecek açık bir yüzey yoksa etkisiz kalır.

Öncelikli aksiyonlar:

- **SOME ekiplerinizi** agentic AI saldırılarda nasıl kullanılıyor konusunda bilgilendirin, en azından farkında hale getirin.

- **İnternete açık varlıkları sınırlandırın.** Kaldırılamayan maruziyetler için telafi edici kontroller uygulayın.

- **Zafiyet Yönetimi Programı uygulayın.** Zafiyetleri yönetirken muhakkak önceliklendirin, takvimlendirin ve takip edin. Süreçlerinize bir zafiyet yönetim aracı muhakkak dahil edin.

- **Etkili yama yönetimi yürütün.** Yüksek riskli zafiyetlere öncelik verin; yama mümkün değilse varlığı izole edin veya kaldırın.

- **Phishing'e dayanıklı MFA'ya geçin.** Eski (legacy) kimlik doğrulama yöntemlerini tamamen devre dışı bırakın.

- **En az ayrıcalık ilkesini uygulayın.** Hesaplar, roller ve servis hesapları yalnızca görevleri için gereken izinlere sahip olmalı.

- **Ağ segmentasyonu yapın.** Fiziksel veya mantıksal sınırlarla olası bir ihlalin etkisini sınırlayın.

- **Savunmayı otonom** hale getirmek için planlamaları ve önceliklendirmeleri yapın.

Yukarıdaki tüm maddeler için Deresys Teknik Ekibi ile ön görüşme yapabilirsiniz: [info@deresys.com.tr](mailto:info@deresys.com.tr)

Bu maddeler aslında yeni değil; defense-in-depth prensibinin temel bileşenleri. CISA'nın vurgusu, AOF çağında bu temel hijyenin artık "olursa iyi olur" değil, "olmazsa olmaz" statüsünde olduğu.

## Tespit Yeteneklerini Güçlendirmek İçin Neye Odaklanmalı?

AOF'lerin en belirgin imzası, insan operatörün bırakacağı izlerden farklı bir davranış deseni sergilemesi. Yüksek hacimli, patlama tarzı (burst) aktiviteler ve güvenlik araçlarının ani şekilde devre dışı bırakılması, otomasyon kaynaklı bir sızmanın tipik işaretleri.

Tespit tarafında öncelik verilmesi gereken alanlar:

- **Logları merkezi ve korumalı tutun.** Güvenlik ve operasyonel loglar, saldırganın erişemeyeceği ayrı bir SIEM platformunda toplanmalı.

- **Otomasyon işaretlerini izleyin.** Kısa sürede çok sayıda istek, ardı ardına deneme-yanılma veya güvenlik kontrollerinin toplu olarak kapatılması gibi anormallikleri yakalayın.

- **Giden trafiği inceleyin.** AOF'ler zafiyet istismarı veya veri sızdırma sırasında dış servislerle (örneğin kendi komut-kontrol altyapılarıyla veya LLM API'leriyle) iletişim kurabilir; bu trafik normal operasyon profilinden sapma gösterebilir.

- Yukarıda da belirttiğimiz gibi **Otonom Savunma Stratejilerinizi** geliştirin

Kısacası, SOC ekiplerinin artık yalnızca bilinen imzalara değil, "hız ve ölçek" anomalilerine de bakması gerekiyor.

## Olay Müdahale Planları Bu Yeni Tehdide Göre Nasıl Güncellenmeli?

Bir AOF saldırısına hazırlıksız yakalanmak, müdahale süresini saldırganın otomasyon hızına karşı dezavantajlı hale getirir. CISA bu yüzden olay müdahale (IR) planlarının somut senaryolara göre test edilmesini öneriyor.

Pratikte yapılması gerekenler:

- **IR playbook'larını düzenli tatbik edin.** Özellikle şu senaryolara özel playbook hazırlayın: internete açık sistemlerin istismarı, kimlik (identity) ele geçirme, API yetkilendirme kötüye kullanımı, sır ve kimlik bilgisi (secrets/credentials) ifşası. (Bu arada SGB taslak yönetmelikle de artık tatbikatlar zorunlu hale geliyor)

- **Sistem sahiplerini önceden belirleyin.** Bir olay anında kimin, hangi önceden onaylanmış izolasyon/containment adımını atabileceği net olmalı.

- **Adli bilişim (forensics) prosedürlerini pratik edin.** Destek paketleri, disk imajları, dosya ve bellek (memory) yakalama süreçlerinin kurumun tüm büyük platformlarında hızla uygulanabildiğinden emin olun.

Bu üç madde, aslında klasik IR olgunluğunun göstergeleri; ancak AOF'lerin getirdiği hız farkı, bu tatbikatların sıklığını ve gerçekçiliğini artırmayı zorunlu kılıyor.

## Türkiye'deki Siber Güvenlik Ekosistemi Bu Uyarıdan Ne Çıkarmalı?

CISA uyarısı doğrudan ABD kamu kurumlarına ve kritik altyapıya yönelik olsa da, aynı AOF ailesinin (ARTEX, Cairn, PentAGI, HexStrike, Cyber Strike AI gibi) küresel ölçekte kullanıldığı biliniyor; Microsoft'un finans sektörünü hedef alan ARTEX istismarlarına dair ayrı bir blog yazısı yayımlamış olması bunun bir göstergesi.

Türkiye'deki kurumlar için çıkarılacak dersler:

- İnternete açık varlık envanteri ve yama yönetimi süreçleri, "manuel insan hızına" göre değil "otomasyon hızına" göre yeniden değerlendirilmeli.

- SOC ekiplerinin, otomasyona özgü davranışsal anomali tespiti konusunda (burst aktivite, toplu güvenlik aracı devre dışı bırakma gibi) yeteneklerini güçlendirmesi gerekiyor.

- IR tatbikatları, özellikle kimlik ele geçirme ve API yetkilendirme kötüye kullanımı senaryolarını kapsayacak şekilde güncellenmeli.

- Yönetim kurullarına ve karar vericilere, saldırı yüzeyi küçültme yatırımlarının artık ertelenebilir değil, önceliklendirilmesi gereken bir konu olduğu aktarılmalı.

## Sonuç: Savunmanın Önceliği Ne Olmalı?

CISA'nın mesajı aslında basit: AOF'ler yeni bir saldırı türü icat etmiyor, mevcut zafiyetleri ve TTP'leri çok daha hızlı ve geniş ölçekte istismar ediyor. Bu da savunma tarafının defense-in-depth prensiplerini "yavaş bir saldırgana karşı yeterli" seviyesinden çıkarıp, otomasyon hızına dayanıklı hale getirmesini gerektiriyor. Bu da yine otonom stratejilerin önemini vurgulamakta.

Kurumlar için en kritik adım, maruziyeti yönetmek ve azaltmak, tespit yeteneklerini otonom saldırılar için ölçeklemek ve otomasyon imzalarına göre güçlendirmek ve IR planlarını gerçekçi senaryolarla düzenli test etmek. Bu üç alanda hazırlıklı olan kurumlar, AOF destekli saldırıların getirdiği hız ve ölçek avantajını önemli ölçüde dengeleyebilir.


## Kaynaklar

1. CISA — [Defending Against Malicious Use of Agentic Offensive Frameworks](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), 30 Kasım 2026.
