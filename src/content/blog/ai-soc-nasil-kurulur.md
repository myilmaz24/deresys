---
title: "AI SOC nasıl kurulur ve nasıl konumlandırılır?"
description: "AI SOC bir ürün değil, işletim modelidir: ajan yetki basamakları, referans mimari, prompt injection, Türkiye'deki taslak regülasyon ve başarı ölçüleri."
pubDate: 2026-12-25
author: "DERESYS"
tags: ["Yapay Zeka Güvenliği"]
image: "/blog/ai-soc-nasil-kurulur/cover.png"
imageAlt: "Alarm akışını süzen kalkan içindeki yapay zekâ çekirdeğini gösteren grafik"
---

Sektörün ve teknolojinin geleceği her noktada yapay zeka desteğine ve yapay zeka destekli hizmetlere doğru gidiyor.

Ülkemizde de özellikle savunma hızını arttırabilmek adına son dönemde sıkça duyduğumuz AI SOC kavramı konuşulmaya ve konumlandırılmaya başlandı.

[Artex gibi frameworklerle](/blog/otonom-saldiri-cerceveleri-aof) saldırıların hızı, AI marifetiyle de etkisi artıyor. Siber güvenlik alanında paranoya ve bu paranoyaya bağlı kaygı seviyesi çok yükseldi. Dolayısıyla en azından savunma hattını hızlandırmak açısından doğru bir noktadayız.

Yaptığımız AI SOC kurgularında başlangıçta en sık karşılaştığımız soru genelde “Yapay zekâ alarm inceleyebilir mi?” olmuyor; zaten üreticilerin ortaya koyduğu iddia büyük ölçüde inceleyebilir. Asıl sorular genelde: Neye bakarak karar veriyor? Neyi kendi başına yapabiliyor? Yanıldığında bunu kim, ne zaman fark ediyor?

Gelin konuyu biraz daha derinleştirip bir netliğe bağlayalım;

## AI SOC bir ürün değil, bir işletim modelidir

AI SOC, alarmı inceleyen bir ajanın SOC süreçlerine, yetki kurallarına ve insan denetimine bağlandığı çalışma düzenidir. Ürün konumlandırmak ve lisans almak bunun yalnızca bir parçasıdır.

Sık karıştırılan üç kavramı ayırmak gerekiyor:

|               | **SOAR otomasyonu**               | **AI asistan**                          | **AI SOC ajanı**                           |
|---------------|-----------------------------------|-----------------------------------------|--------------------------------------------|
| Ne yapar?     | Önceden yazılmış akışı çalıştırır | Analistin sorusuna yanıt verir, özetler | Soruşturmayı kendi planlar ve karar önerir |
| Kim başlatır? | Tetikleyici kural                 | Analist                                 | Alarmın kendisi                            |
| Zayıf noktası | Akışta olmayan durum              | Sorulmayan soru                         | İkna edici ama yanlış karar                |

Beklenti yüksek, ama olgunluk henüz düşük. Gartner’ın 2026 güvenlik operasyonları Hype Cycle raporu, AI SOC ajanlarını beklentilerin zirvesine yerleştiriyor. [Rapordan aktarılan](https://www.cybersecurity-insiders.com/the-ai-soc-pitch-quotes-one-gartner-document-read-the-other-one/) diğer değerlendirmeler de net: pazara yayılım yüzde 1 ile 5 arasında, ana akım kullanıma 5 ila 10 yıl var ve tam otonomi bugün için gerçekçi değil.

Bu rapora bakarak elbette beklemek gerekir gibi bir karar doğru olmaz. Kontrollü başlamak ve satıcı vaadini kendi verinizle sınamak gerektiği sonucuna varmak gerekir. Yani AI teknolojisinin kendi gelişiminin de önümüzdeki dönemde ne getireceği belli değil. Dolayısıyla önce eksiden sıfıra gitmek amaçlanmalı.

## Konumlandırma: AI SOC nereye oturur?

AI agent SIEM’in, EDR’ın veya analistin yerine geçmez. Tespit ile müdahale arasındaki karar katmanına oturur: alarmı alır, bağlam toplar, gerekçeli bir sonuç (reasoning) üretir.

Konumlandırmada en sık yapılan hata, otonomiyi tek bir ayar düğmesi gibi düşünmektir. Yetki her alarm ailesi için ayrı verilmelidir ve iki soru birbirinden bağımsız puanlanmalıdır:

- **Uygunluk:** Bu alarm ailesinde yeterli veri, yazılı bir inceleme adımı ve tutarlı geçmiş kararlar var mı?

- **Yetki tavanı:** Yanlış karar verilirse iş etkisi ne olur?

Tekrar eden bir oltalama bildirimi ile domain admin hesabındaki anormal oturum aynı yetkiyi hak etmez. İkincisinde agent çok iyi analiz yapsa bile öneri seviyesinde kalmalıdır.

Biz yetkiyi beş basamakta ele alıyoruz. Her basamağa takvimle değil, ölçülmüş bir kapıdan geçerek çıkılır.

![AI SOC ajan yetki basamakları A0–A4 ve her basamağa geçiş kapıları](/blog/ai-soc-nasil-kurulur/yetki-basamaklari.png)

## Teknik mimari: model en küçük parça

Sağlam bir AI SOC’ta karar kalitesini modelden çok, modelin etrafındaki katmanlar belirler.

![AI SOC referans karar akışı: sinyal kaynakları, maskeleme, salt okuma ajan, politika kapısı ve insan onayı](/blog/ai-soc-nasil-kurulur/karar-akisi.png)

### Veri ve bağlam

Agent, varlığın ne kadar kritik olduğunu, hesabın kime ait olduğunu ve planlı değişiklikleri bilmiyorsa tahmin yürütür. Varlık envanteri, kimlik bilgisi, geçmiş vaka kayıtları ve tehdit istihbaratı soruşturmaya bağlanmalıdır. (özellikle crown jewels)

### Araç erişimi

Ajan varsayılan olarak salt okuma yetkisiyle çalışmalı, kendine ait bir servis kimliği kullanmalıdır. Analist hesabı veya geniş yetkili ortak bir anahtar verilmemelidir.

### Politika kapısı

Aksiyon izni modelin içinde değil, dışında ve deterministik kurallarla verilmelidir. Model “bu sunucuyu izole et” diyebilir; o sunucunun izole edilip edilemeyeceğine politika motoru karar verir.

### Prompt injection

Bir SOC agentı işi gereği güvenilmeyen içerik okur: e-posta gövdesi, komut satırı, URL, log alanı. Dil modelleri talimat ile veriyi güvenilir biçimde [ayırt edemiyor](https://www.helpnetsecurity.com/2026/06/11/owasp-prompt-injection-ai-security-failures/). OWASP, prompt injection’ı agent uygulamaları için hazırladığı ilk 10 riskin altısıyla ilişkilendiriyor.

Pratik bir tasarım kuralı: İnsan onayı olmadan çalışan bir agent şu üç özellikten en fazla ikisini taşımalıdır:

- hassas veriye erişim,

- güvenilmeyen içerik okuma,

- dışarıyla iletişim veya durum değiştirme.

SOC agent’ta ilk ikisi neredeyse her zaman olmak zorunda. Üçüncüsü bu yüzden yetki bloğunun arkasında durmalı.

### Kanıt ve “karar veremedim”

Her karar; bakılan veriler, çalıştırılan sorgular ve gerekçesiyle beraber kayda geçmelidir. “Sonuçsuz” (inconclusive) da geçerli bir çıktı olmalıdır. Emin olmadığını söyleyemeyen bir agent, yanlışını doğruymuş gibi yüksek bir özgüvenle savunabilir.

## Kurulum: platformdan önce yapılması gereken

AI SOC projeleri çoğu zaman model yüzünden değil, hazırlık eksikliğinden tıkanacak: etiketsiz alarmlar, yazılmamış runbook’lar, herkesin farklı kullandığı kapanış kodları.

1.  **Kapanış taksonomisini düzeltin.** “Yanlış pozitif”, “zararsız ama gerçek” ve “incelenmeden kapatıldı” aynı kodu paylaşmamalı.

2.  **Kendi baseline’ınızı belirleyin.**

3.  **5-10 alarm ailesiyle başlayın.**

4.  **Gölge modda çalıştırın.** Agent ve analistin birlikte çalıştığı süreyi iyi belirlemek önemli.

5.  **Alarm ve aksiyon yetkilendirmelerini tek tek açın.**

6.  **Geri Alma ve Unlearning Tasarımları.** Model, prompt, kural veya log kaynağı değiştiğinde performans ve özgüven kayabilir. Eşik değişirse yetki otomatik olarak bir alt basamağa düşmelidir.

## Türkiye’de mimariyi belirleyecek başlık: regülasyon

Siber Güvenlik Başkanlığı’nın görüşe açtığı [Siber Dayanıklılık Yönetmeliği Taslağı](https://cdn.siberguvenlik.gov.tr/public/news/siber-dayaniklilik-yonetmeligi.pdf), AI SOC tasarımını doğrudan ilgilendiriyor. Metin henüz taslak; yayımlanacak son hâli farklı olabilir.

| **Taslak hüküm**                                                                                                                                           | **AI SOC için anlamı**                                                   |
|------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| Algoritmik ve otonom sistemler korunması gereken kritik veri ve logları doğrudan kullanamaz; maskeleme, anonimleştirme veya sentetik veri gerekir (m.61/2) | Log ile model arasına bir maskeleme katmanı tasarlanmalı                 |
| Bu sistemlerde girdi-çıktı filtresi ve düzenli denetim aranır (m.61/3)                                                                                     | Prompt injection savunması belgelenmeli ve test edilmeli                 |
| Kritik altyapıya sahip kuruluşlar kamuya açık yapay zekâ modellerine veri aktaramaz (m.61/5)                                                               | Modelin nerede barındırılacağı projenin ilk kararlarından biri olmalı    |
| Kritik altyapı karar süreçlerinde kararlar izlenebilir ve gerekçelendirilebilir olmalı (m.61/8)                                                            | Her agent kararı kanıtıyla saklanmalı                                    |
| Kurumsal SOME yükümlüleri olayları tespitten itibaren en geç 12 saat içinde bildirir (m.33)                                                                | Agent bildirim taslağını hazırlayabilir; bildirim kararı insanda kalmalı |

Kişisel veriler için KVKK, sektöre göre de ilgili düzenleyici kurumun kuralları ayrıca değerlendirilmelidir. Bu bölüm hukuki görüş değildir.

## Başarı nasıl ölçülür?

“Ayda on bin alarm kapattık” bir başarı ölçüsü değildir. Kapatılanların kaçının yanlış kapatıldığını söylemez.

| **Ölçü**                                   | **Cevapladığı soru**                                          |
|--------------------------------------------|---------------------------------------------------------------|
| Yapay zekâ ile analist uyum oranı          | Aynı vakada aynı sonuca varıyorlar mı? (alarm ailesi bazında) |
| Kaçırılan gerçek pozitif                   | Agent’ın zararsız dediği gerçek saldırı var mı?                  |
| Sonuçsuz oranı                             | Agent ne sıklıkla işi insana bırakıyor?                       |
| Alarm başına analist dakikası              | Gerçekten zaman kazanılıyor mu?                               |
| İlk aksiyon ve kapanış süresi (MTTA, MTTR) | Müdahale hızlanıyor mu? (öncelik seviyesine göre)             |

Uyum oranı tek başına yanıltabilir. Alarmların büyük kısmı zaten zararsızsa, her şeye “zararsız” diyen bir agent da yüksek skor alır. Bu yüzden kaçırılan gerçek pozitif ayrı izlenmeli ve yetki artışında veto hakkı olmalıdır.

## Deresys bu işe nereden bakıyor?

Bu yazıdaki yaklaşım masa başında değil, operasyonun içinden çıktı. Kurucumuzun uzun süre yürüttüğü SOC ve MSSP yönetimi ile birlikte 7/24 yönetilen güvenlik hizmeti yöneticiliği geçmişi var. Deresys olarak da bir AI agent’ının ilk incelemeyi yaptığı, insanların doğruladığı ve müdahale ettiği bir model üzerinde çalışıyoruz.

AI SOC danışmanlığında iki aşamada çalışıyoruz:

- **Hazırlık ve Olgunluk Değerlendirmesi:** Verinizi, vaka kayıtlarınızı ve süreçlerinizi inceler; hangi alarm ailesinde, hangi yetkiyle başlanacağını ve regülasyon kısıtlarını ortaya koyarız.

- **Dönüşüm Danışmanlığı:** İşletim modelini, politika kurallarını, gölge modu ve yetki geçişlerini sizinle birlikte kurarız.

Modelimizin ayrıntıları için [Deresys AI SOC](/cozumler/ai-soc) sayfasına bakabilir, kendi ortamınızı değerlendirmek için [bizimle iletişime geçebilirsiniz](/iletisim).

## Kaynaklar

- [Cybersecurity Insiders: Gartner 2026 Hype Cycle’da AI SOC ajanları](https://www.cybersecurity-insiders.com/the-ai-soc-pitch-quotes-one-gartner-document-read-the-other-one/)

- [Help Net Security: ajan güvenliğinde prompt injection](https://www.helpnetsecurity.com/2026/06/11/owasp-prompt-injection-ai-security-failures/)

- [Siber Güvenlik Başkanlığı: Siber Dayanıklılık Yönetmeliği Taslağı](https://cdn.siberguvenlik.gov.tr/public/news/siber-dayaniklilik-yonetmeligi.pdf)
