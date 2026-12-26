// Çözümler menüsü — üst menü, /cozumler sayfası ve alt bilgi aynı listeyi kullanır.
// Yapı: D:\\Deresys\\Cozumler klasör yapısı.
// Ürün bilgileri: şirket sunumu (v8). Üreticinin performans rakamları yazılmaz.

export const solutions = [
  {
    id: 'danismanlik',
    title: 'Danışmanlık Hizmetleri',
    items: [
      { title: 'Olay Müdahale Hazırlık Programı', sub: 'Hazırlık ve tatbikat', href: '/cozumler/olay-mudahalesi#om-2', more: [{ label: 'Olay Müdahale Eğitimi', href: '/cozumler/olay-mudahale-egitimi' }] },
      { title: 'Siber Güvenlik Strateji ve Yol Haritası Programı', sub: 'Olgunluk ölçümü ve plan', href: '/cozumler/olgunluk-programi' },
      { title: 'SOC Danışmanlıkları', sub: 'Kurulum, denetim, sağlık kontrolü', href: '/cozumler/soc-danismanligi' },
      { title: 'vCISO', sub: 'Bilgi güvenliği yönetişimi', href: '/cozumler/vciso' },
      { title: 'YZ Güvenlik Danışmanlığı', sub: 'ML ve LLM sistemleri', href: '/cozumler/yz-guvenlik-danismanligi' },
      { title: 'YZ SOC Danışmanlığı', sub: 'Hazırlık ve dönüşüm', href: '/cozumler/yz-soc-danismanligi' },
    ],
  },
  {
    id: 'muhendislik',
    title: 'Mühendislik Hizmetleri',
    items: [
      { title: 'SIEM / SOAR Yapılandırma ve İşletim', sub: 'Kurulum, işletim, otomasyon', href: '/cozumler/siem', more: [{ label: 'SOAR', href: '/cozumler/soar-otomasyon' }, { label: 'MSS', href: '/cozumler/mss' }] },
      { title: 'Siber Tespit ve Algılama', sub: 'Detection Engineering', href: '/cozumler/tespit-muhendisligi' },
      { title: 'SOC Kurulum ve Entegrasyon', sub: 'AI SOC onboarding', href: '/cozumler/soc-kurulum-entegrasyon', more: [{ label: 'Deresys AI SOC', href: '/cozumler/ai-soc' }] },
      { title: 'Tespit ve Müdahale Hizmetleri', sub: 'EDR / NDR işletimi', href: '/cozumler/edr-ndr', more: [{ label: 'Uç Nokta Koruma', href: '/cozumler/av-uc-nokta-koruma' }] },
    ],
  },
  {
    id: 'ozel',
    title: 'Siber Güvenlik Özel Servisleri',
    items: [
      { title: 'Compromise Assessment', sub: 'İhlal izi incelemesi', href: '/cozumler/tehdit-avciligi-compromise-assessment' },
      { title: 'Incident Response', sub: 'Olay müdahalesi', href: '/cozumler/incident-response', more: [{ label: '7/24 Olay Müdahale Hattı', href: '/hotline' }] },
      { title: 'Threat Hunting', sub: 'Hipotez bazlı tehdit avcılığı', href: '/cozumler/tehdit-avciligi-compromise-assessment' },
    ],
  },
  {
    id: 'teknoloji',
    title: 'Teknoloji Çözümleri',
    items: [
      {"title": "Apire", "id": "apire", "sub": "AI güvenlik geçidi", "href": "/cozumler#apire", "points": ["Uygulama kodu değişmeden yapay zekâ sağlayıcılarının önünde çalışır", "Prompt injection ve jailbreak denetimi, hassas veri maskeleme", "Bulut, on-premise veya hava boşluklu kurulum"], "site": "apire.io"},
      {"title": "Binalyze AIR", "id": "binalyze-air", "sub": "DFIR platformu", "href": "/cozumler#binalyze-air", "points": ["Uç noktalardan tek konsoldan uzaktan adli kanıt toplama", "YARA, Sigma ve MITRE ATT&CK ile otomatik triyaj", "SIEM, EDR, XDR ve SOAR entegrasyonu"], "site": "binalyze.com", "detail": {"label": "Tehdit avcılığı hizmeti", "href": "/cozumler/tehdit-avciligi-compromise-assessment"}},
      {"title": "CyberFortress", "id": "cyberfortress", "sub": "Zararlı yazılım tespiti", "href": "/cozumler#cyberfortress", "points": ["Sandbox ve statik analiz", "İmza beklemeden zero-day tespiti", "MITRE ATT&CK eşlemesi ve REST API"], "site": "cyber-fortress.com"},
      {"title": "ICS Fusion", "id": "ics-fusion", "sub": "OT / IoT görünürlük ve risk", "href": "/cozumler#ics-fusion", "points": ["Endüstriyel ve IoT ortamlarında varlık görünürlüğü", "Risk istihbaratı ve uyum yönetimi"], "detail": {"label": "Ürün ayrıntıları", "href": "/cozumler/ics-fusion"}},
      {"title": "OctoXLabs", "id": "octoxlabs", "sub": "Siber varlık yönetimi", "href": "/cozumler#octoxlabs", "points": ["Cihaz, yazılım, kimlik ve sertifikaların güncel envanteri", "Gölge BT ve ajansız cihazların görünürlüğü", "Açıkların bağlama göre önceliklendirilmesi"], "site": "octoxlabs.com"},
      {"title": "OSM", "id": "osm", "sub": "Offensive Security Manager · CTEM", "href": "/cozumler#osm", "points": ["Ağ, bulut, kod ve kimlik bulguları tek maruziyet görünümünde", "İş etkisine göre önceliklendirme, her bulguya sahip ve süre", "NIST ve ISO 27001 eşlemesi, yönetim raporu"], "site": "ofsecman.io"},
      {"title": "Priam AVA", "id": "priam-ava", "sub": "AI SOC analisti", "href": "/cozumler#priam-ava", "points": ["Her alarmı kanıtla inceler, gerekçeli karar ve rapor üretir", "Mevcut SIEM ve EDR ile çalışır"], "site": "priam.ai", "detail": {"label": "Deresys AI SOC", "href": "/cozumler/ai-soc"}},
    ],
  },
];
