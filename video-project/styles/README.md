# STİL SİSTEMİ — Actually Dude video stilleri

Kullanıcı talimatı (kalıcı): videolarda **smokich.gosem.dev/stil** sitesinin üç stili
**KESİK KÂĞIT + KİNETİK TİPOGRAFİ + KÂĞIT POSTER üçünün BİRDEN** kullanılır.
Prompt'lar okundu, analiz edildi ve bu klasörde üretim sözleşmesine dönüştürüldü.

## DEĞİŞMEZLER (kullanıcı, açık talimat — her videoda aynı)
- **60 FPS** (sitenin 30 fps varsayılanı GEÇERSİZ)
- **YouTube Shorts formatı: dikey 1080×1920, 9:16** (sitenin yatay seçeneği GEÇERSİZ)

## Stil dosyaları
| Dosya | Stil | Neye iyi |
|---|---|---|
| `kesik-kagit.md` | Kesik Kâğıt — elle kesilmiş sıcak katmanlar | süreçler, mekanizmalar, sıcak anlatım |
| `kinetik-tipografi.md` | Kinetik Tipografi — yazının kendisi görüntü | fikirler, ipuçları, alıntılar, mit yıkma |
| `kagit-poster.md` | Kâğıt Poster — düz mürekkep, büyük çizim | kanal anlatımları, tek büyük fikir, sakin premium |

**KURAL: her videoda üç stil de bulunur** — stil seçilmez, üçü birlikte kullanılır.
Hangi bölümün hangi stilde olduğu ve geçiş cihazları `plan.md`'deki stil haritasına yazılır.

## ÜÇ STİLİN BİRLEŞİMİ (kombinasyon sözleşmesi)

### Bölüm eşlemesi (içerik karar verir; varsayılan şablon)
| Anlatı anı | Stil | Neden |
|---|---|---|
| Açılış kancası / büyük soru | **Kâğıt Poster** | sakin, premium, tek büyük illüstrasyon |
| Mekanizma / süreç / "nasıl çalışır" | **Kesik Kâğıt** | katmanlı kâğıt diyagram, fiziksel derinlik |
| Hızlı argüman / mit yıkma / karşılaştırma / sayılar | **Kinetik Tipografi** | yazı başrol, hızlı dönüşümler |
| Çözüm / kapanış / maskot kartı | **Kâğıt Poster** | sakin iniş, marka kartı |

Bu varsayılan bir şablon; içerik farklıysa eşleme değişir ama **üç stil de en az bir anlamlı
bölümde görünür**. ~50–65 s'lik Short'ta tipik olarak 3–5 stil bölümü olur.

### Birleştirici tutkal (karışık değil, tek tasarımcının serisi gibi durmalı)
1. **Tek mavi palet** tüm bölümlerde (rol eşlemeleri stil dosyalarında) — en güçlü tutkal
2. **Ortak font sistemi** tüm bölümlerde (bundle'lı display + destek); Poster bölümü aynı
   ailenin dar/kalın varyantını kullanır, yabancı font girmez
3. **Marka chrome sabit:** "ACTUALLY DUDE" etiketi her karede, maskot kapanışta — stil değişse de değişmez
4. **Stil bölümleri en az bir tam fikir sürer;** saniye başına stil titremesi YOK
5. **Stil değişimi anlatı dönümüne oturur** (word-clock): "ama", "işte nasıl", "yani", çözüm anı
6. Güvenli alan, yazı boyutları, loudness hedefleri, deterministik render — hepsi sabit

### Stiller arası geçiş cihazları (malzemeye uygun, motive)
- **Poster → Kesik Kâğıt:** düz baskı illüstrasyon "kabarıp" katmanlara ayrılır — mürekkep
  fiziksel kâğıda dönüşür, contact shadow'lar belirir
- **Kesik Kâğıt → Kinetik:** kâğıt parçalar kayıp istiflenirken üstlerindeki yazı serbest kalır
  ve hero kelime olur; ya da banner'daki başlık kopuşup kinetik başrol olur
- **Kinetik → Poster:** dev kinetik kelime yavaşlayıp "oturur", kâğıda düz basılır (mürekkep
  yerleşir), kompozisyon poster sakinliğine iner
- **Kesik Kâğıt → Poster:** katmanlar düzleşip tek baskıda birleşir, gölgeler sıfıra iner
- **Poster → Kinetik:** poster başlığı sayfadan kalkıp hareketlenir; illüstrasyon düz zemine çekilir
- **Kinetik → Kesik Kâğıt:** kelimeler, kayıp gelen kâğıt parçalarına bağlı etiketlere dönüşür

Geçişler word-clock'taki dönüm kelimesine hizalanır; her geçişte malzeme mantığı korunur
(kâğıt yırtılmaz/erimez, mürekkep akmaz). Aynı geçiş cihazı videoda en fazla 1–2 kez.

## Kaynaklar (okundu, analiz edildi)
- Site: https://smokich.gosem.dev/stil/
- Uzun prompt'lar: `…/stil/stiller-uzun/kesik-kagit.txt` (4 bölüm), `…/stil/stiller-uzun/kinetik.txt` (5 bölüm)
- Kâğıt Poster: ana sayfadaki stil prompt'u (uzun versiyonu yok) + craft sözleşmesi
- Skill metodolojisi: https://smokich.gosem.dev/stil/stil-skill.md
- Craft sözleşmeleri (aynı yazar): github.com/ersinkoc/AI-Video-Factory → `packages/core/src/style-craft.ts`
- Lisans notu: stil prompt'ları tasarım dili olarak kullanılır; orijinal artwork/kompozisyon/metin
  kopyalanmaz ("Take the style, not the picture"). Her kare konuya göre yeni düzen.

## Sitenin ortak kalite standardı (üç stil için de geçerli)
1. **Demo reel değil, açıklama:** grafiklerin kendisi öğretir; hiçbir şey öğretmeyen dekor kesilir
2. **Bağlı hikâye:** sahneler birbirinin içinden doğar; bir fikrin öğesi sonrakinin başlangıcı olur;
   ayrı kartlardan slayt gösterisi ASLA
3. **Net hiyerarşi:** an başına tek ana fikir, tek odak, cömert marj, telefonda okunur ve
   okunacak kadar sabit tutulan yazı
4. **Pürüzsüz:** her şeyde easing; jitter, popping, "hiçbir şeyin kararlaştırılmadığı kare" yok
5. **Doğrulama:** timeline boyunca çok sayıda PNG kare render et, bak, düzelt; sonra final MP4

## Bizim pipeline'a eşleme (site prompt'u → mevcut üretim)
Site prompt'unun "Claude Code adaptation" bölümü zaten bizim yaptığımız şeyi ister:
- `window.seek(t)` deterministik kare → **Remotion frame modeli** (aynı kare = aynı piksel)
- Headless Chrome + ffmpeg MP4 → **render.mjs + master.mjs + verify.mjs**
- Seslendirme = master clock, Whisper kelime zamanları → **mevcut word-clock (asr/words.json)**
- Altyazı kapalı, müzik kullanıcının dosyası + ducking, SFX seyrek ve anlamlı → mevcut AudioPlan
- Storyboard: kullanıcı onayı istenmezse iç planla ilerle (bizde plan.md + still review)
- Efektler: vault motorları + stile özgü bileşenler; stilin malzeme dili token'lara işlenir

## Marka entegrasyonu
- Chrome etiketi **"ACTUALLY DUDE"** her karede; kapanışta maskot (`public/brand/mascot.png`)
- Marka paleti (mavi) referansı: `out/brand-palette.md`
- **Palet politikası:** aşağıdaki karar kullanıcının seçimiyle netleşir.

### Palet kararı (kullanıcı seçti: "Hep mavi marka paleti")
Üç stilin **malzeme ve hareket dili aynen korunur**, renkler **Actually Dude mavi paletiyle**
değiştirilir. Site prompt'larındaki paletler yalnızca ROL REFERANSI olarak kalır (hangi rengin
hangi işi yaptığı); üretimde her role mavi karşılığı gelir. Rol eşlemeleri her stil dosyasının
"MARKA PALETİ" bölümündedir.

Ortak marka paleti: Prussian `#04214E` (mürekkep/koyu) · True Cobalt `#052B91` (derin vurgu) ·
Sapphire Sky `#0A74D3` (imza vurgu) · Fresh Sky `#4EA3D9` (orta ton) · Deep Sky `#40BCF8`
(parlak vurgu) · Pale Sky `#EAF6FD` (kâğıt/zemin) · Slate `#5B6E92` (soluk destek yazısı).
Maskot zemini = Pale Sky olduğundan her stilin yüzeyinde kutusuz kaynaşır.

## Teknik taban (mevcut, değişmez)
- Remotion 4.0.547, React 19.3.1, TS 5.9.3; 1080×1920 @ 60fps
- Güvenli alan x80/y110; hero ≥84px, destek yazı ≥44px
- Master hedef: I −14 LUFS / TP −1.5 dBTP / LRA ≤11
- Fontlar bundle'lı; Türkçe glif kontrolü (ı İ ş ğ ç ö ü) TR videolarda; EN videolarda en-US casing
