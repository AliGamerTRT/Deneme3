# STİL 1 — KESİK KÂĞIT (Editorial Paper Cut-Out)

Kaynak: https://smokich.gosem.dev/stil/stiller-uzun/kesik-kagit.txt (tam prompt, 4 bölüm)
+ yazarın craft sözleşmesi: github.com/ersinkoc/AI-Video-Factory → `packages/core/src/style-craft.ts` (`paper-cutout`)

**Öz:** Elle kesilmiş construction-paper katmanlarının editoryal infografiklerle birleştiği,
sıcak, el yapımı hissi veren ama profesyonel motion-design disipliniyle hareket eden stil.
"Düz vektör + grain overlay" DEĞİL — fiziksel kâğıt malzemesi taklidi esastır.
**Neye iyi:** süreçler, mekanizmalar, sıcak anlatım, halk hikâyesi / doğa / kültür / eğitim.

## Palet (prompt'un birebir değerleri)
| Rol | Hex |
|---|---|
| Warm cream (zemin) | `#F3EBDD` |
| Charcoal (mürekkep/yazı) | `#243139` |
| Terracotta | `#C56B50` |
| Mustard | `#E8B65C` |
| Sage green | `#8A9B7C` |
| Dusty blue | `#7C9DA5` |
| Pale cardstock (kart yüzeyi) | `#FFF8EB` |

Derinlik/kontrast için koyu-açık varyasyonlar serbest. Renkler mat kâğıt olarak davranır.

## MARKA PALETİ (üretimde kullanılan — kullanıcı kararı: hep mavi)
Yukarıdaki site paleti rol referansıdır; üretimde rollerin mavi karşılıkları:
| Stil rolü | Marka rengi | Hex |
|---|---|---|
| Warm cream (zemin kâğıdı) | Pale Sky | `#EAF6FD` |
| Charcoal (mürekkep/yazı) | Prussian | `#04214E` |
| Terracotta (sıcak imza vurgu) | Sapphire Sky | `#0A74D3` |
| Mustard (parlak vurgu) | Deep Sky | `#40BCF8` |
| Sage green (orta ton katman) | Fresh Sky | `#4EA3D9` |
| Dusty blue (derin katman) | True Cobalt | `#052B91` |
| Pale cardstock (kart yüzeyi) | türetilmiş açık yüzey | `#F5FBFF` |

Katman derinliği için bu mavilerin koyu/açık varyasyonları serbest; mat kâğıt davranışı,
sıcak-gölge yerine marka tonunda yumuşak gölge (Prussian'ın düşük opaklığı).

## Malzeme ve yüzey (stilin kalbi)
Her kâğıt nesnesinde ZORUNLU:
- Hafif kusurlu kesim kenarları (tam düzgün geometri değil)
- İnce, SABİT fiber dokusu (grain objeye yapışık, hareketle birlikte taşınır)
- İnce "açık kâğıt kenarı" (kesit kalınlığı hissi)
- Tutarlı yönlü ışık + sıcak yumuşak gölgeler (katman ayrımı = derinlik)
- Ön / orta / arka plan katmanları; sığ fiziksel derinlik (tam 3D değil)
- Aşırı blur ve yapay parlaklık YOK; mat yüzey

## İllüstrasyon
- Karmaşık nesneler BİRDEN FAZLA ayrı kâğıt parçasından kurulur (tek sembol değil)
- Tanınabilir, parçalı, oranları düşünülmüş çizimler; detay anlam kattığı yerde
- Her büyük obje ya bilgi verir, ya mekân kurar, ya hikâyeye katılır — alakasız dekor yok
- Basit semboller tek başına sahne odağı olamaz

## Editoryal infografik öğeleri
Kâğıt dünyasına ENTEGRE (üstüne yapıştırılmış gibi durmayan): animasyonlu bilgi kartları,
callout/annotasyonlar, bağlantılı süreç diyagramları, karşılaştırma düzenleri, ilerleme
göstergeleri, akan bilgi yolları, katmanlı grafikler, patlatılmış görünüm (exploded view),
hareketli parçaya bağlı etiketler, vurgulanan veri ilişkileri. Konuya göre seç; hepsini her sahneye koyma.

## Tipografi
- Kısa başlıklar + konumlandırılmış etiketler + ara sıra sayısal öğeler
- Yazı kesik-kâğıt banner, fiziksel etiket veya kart üzerinde durabilir
- Ölçek kontrastı bilinçli; minik açıklama paragrafları ve karmaşık metin efektleri yok
- Craft sözleşmesi: kalın kısa başlıklar (weight ~800), bir kez reveal → sonra SABİT; uçuşan harfler yok

## Hareket imzası
- Kısa video için ~12–18 anlamlı beat, 4–6 öğrenme noktası, 4–5 ana kompozisyon (her biri çok beat'li)
- KOORDİNELİ, üst üste binen hareket: başlık reveal olurken kâğıt obje toplanır, annotasyonlar
  hemen ardından girer, diyagram altta gelişir. Sahne geçişi devam eden aksiyondan doğar;
  tüm kompozisyonu durdurup yeni sahne açma YOK
- Kâğıda özgü: parçalar birleşip illüstrasyon olur; katmanlar kalkar/katlanır/döner/kayar/oturur;
  şeritler açılıp diyagram olur; kâğıt pencereler detay açar; istifli parçalar ayrılıp iç mekanizmayı
  gösterir; etiketler hareketli parçaya bağlı; ön plan sayfaları kompozisyonun önünden geçer
- Kâğıt bükülür/katlanır ama sıvı/lastik gibi davranmaz
- **Stop-motion aksanı:** sadece fiziksel kâğıt parçalarında seçici stepped (basamaklı) hareket;
  kamera, tipografi, diyagram ve geçişler TAM fps'te pürüzsüz. Tüm animasyonu 12 fps'e düşürme YOK
- Giriş sözleşmesi: `slide_in` ~0.55 s, kısa yatay kaymalar + sabit contact shadow; siluet korunur;
  anlatılan payoff'tan önce yerleşir
- Kamera: 2D sanal kamera — kontrollü pan, kısa zoom, yeniden çerçeveleme, katmanlı parallax;
  her hareket yeni bir şey göstermeli, sebepsiz sürekli zoom yok

## Teknik (Remotion'a birebir uyumlu)
- Deterministik: herhangi bir t anında tam kare çizilebilir; önceki kareye bağımlılık yok
- Statik geometri/malzeme ↔ animasyonlu özellikler ayrı; path ve dokular cache'li
- Kâğıt greni: iyi karıştırılmış seed'li PRNG (ardışık seed'lerde tek-adım xorshift YASAK);
  dokular her karede YENİDEN ÜRETİLMEZ; obje hareket ederken doku sabit kalır
- Tutarlı gölge/ışık/katman/clipping

## Ses (arama terimleri)
paper slide, paper fold, light tap/click, soft whoosh, paper impact, mechanical movement,
subtle confirmation. Seyrek ve anlamlı anlara bağlı.

## Kaçınılacak ucuz taklitler
- Elastik "pop" girişler (kâğıt lastik değil)
- Parlak plastik gölgelendirme
- Her karede rastgele değişen doku
- Düz vektör + üstüne grain = bu stil DEĞİL
- Onaylı detaylı illüstrasyonu animasyonu kolaylaştırmak için basit sembole indirmek

## Süreklilik
Komşu fikirlerde AYNI kâğıt obje (id) yeniden kullanılır; mekân devam ediyorsa yeri korunur,
yeni ilişki onun etrafında açılır. Slayt gibi kart değiştirme yok.
