# STİL 2 — KİNETİK TİPOGRAFİ (Cinematic Kinetic Typography)

Kaynak: https://smokich.gosem.dev/stil/stiller-uzun/kinetik.txt (tam prompt, 5 bölüm)
Not: Film 1 (NegativityBias) ve Film 2 (LaughterHealth) zaten bu stilde üretildi;
`MASTER_PROMPT.txt` bu stilin tam üretim sözleşmesidir. Bu dosya site prompt'unun özüdür.

**Öz:** Yazının kendisi başrol. Film jeneriği / editoryal motion-identity kalitesinde;
hareket bilgiyi AÇIKLAR (kelime dizisi göstermez). "Uçan kelimeler slaytı" veya
"genel şekillerin üstünde altyazı" DEĞİL.
**Neye iyi:** fikirler, ipuçları, alıntılar, mit yıkma, hızlı argüman, karşılaştırma.

## Palet (prompt'un birebir değerleri)
| Rol | Hex |
|---|---|
| Deep ink | `#10131C` |
| Off-white | `#F5F2EB` |
| Electric cobalt | `#485FFF` |
| Acid yellow | `#E8F54D` |
| Coral accent | `#FF715B` |
| Cool gray | `#A7ADBE` |
| Pure white | `#FFFFFF` |

Her seferinde TUTARLI BİR ALT KÜME seç; her renk her yerde değil. Koyu/açık kompozisyon
değişimi sadece hikâyeyi ilerletiyorsa. Doku harfleri yumuşatamaz.

## MARKA PALETİ (üretimde kullanılan — kullanıcı kararı: hep mavi)
Site paleti rol referansıdır; üretimde rollerin mavi karşılıkları (Film 2'deki schema2 ile aynı):
| Stil rolü | Marka rengi | Hex |
|---|---|---|
| Deep ink | Prussian | `#04214E` |
| Off-white | Pale Sky | `#EAF6FD` |
| Electric cobalt | True Cobalt | `#052B91` |
| Acid yellow (parlak vurgu) | Deep Sky | `#40BCF8` |
| Coral accent (imza vurgu) | Sapphire Sky | `#0A74D3` |
| Cool gray | Slate | `#5B6E92` |
| Pure white | White | `#FFFFFF` |

Bu eşleme Film 2 (LaughterHealth, mavi v2) ile birebir aynıdır; seri tutarlılığı hazır.

## Tipografik hiyerarşi
- **Hero:** devasa, hükmeden kelime/kısa ifade; kenardan sanatsal taşma serbest ama
  anlam için gereken bilgi ASLA kesilmez
- **Açıklayıcı:** okunur cümle parçaları, ilişkiler, kısa etiketler, adımlar
- **Mikro:** annotasyon, indeks, ok, ayraç, metrik — sadece gerçekten gerekliyse
- Kontrast = etki: bir dev kelime + birkaç hassas etiket, eşit boyutlu yazı duvarından güçlüdür

## Font ve dizgi
- Kalın/variable sans birincil sistem; vurguda ölçülü kontrast stil
- Satır sonları planlanır, genişlikler ölçülür (measureText); kerning, baseline, kapitalizasyon,
  optik ortalama, güvenli marj korunur
- Kutuya sığdırmak için harfleri bağımsız küçültme YOK; kelime aralığını bozan keyfî
  harf konumlandırma YOK (kasıtlı gösterilen efekt hariç)
- Fontlar yüklenmeden ölçüm/konumlandırma yapılmaz; glif hatları keskin kalır

## Kompozisyon çeşitliliği (içerik karar verir, zorunlu shot listesi değil)
Dev ortalanmış başlık + minik detaylar · asimetrik dikey hiyerarşi · split-screen karşıtlık ·
tek baskın ifadeye çözülen yoğun yazı duvarı · diyagram etiketine dönüşen kelime ·
büyük sayı + temiz açıklama · ok/yol/grafik içine entegre yazı · geçişte kırılıp yeniden
kurulan editoryal grid.

## Reveal sözlüğü
Maskeli satır reveal'ları ve hassas dikey wipe'lar · görünmez baseline'dan yükselen kelimeler ·
kelime hareketi + iç harf offset'leri · harf-harf reveal sadece fayda sağlıyorsa ·
tracking açılma/sıkışma (doğru final aralıkla) · anlamlı noktaya demirli scale ·
seçili pivot'ta rotasyon · kontrollü skew/shear/stretch · matte arkasına kayan bloklar ·
birbirini iten/yerinden eden kelimeler · negatif alanın açığa çıkardığı içerik.
Hızlı ama temiz reveal; giriş/çıkışlar ifadenin rolüne göre çeşitlenir.

## Öğreten dönüşümler (stilin eğitimsel kalbi)
- Bir anahtar terimi kompozisyonu koruyarak diğeriyle değiştirme
- İfadeyi anlamlı bileşenlere ayırıp bağlama
- Başlığı animasyonlu diyagramın başlığına dönüştürme
- İfadeleri istifleyip/sıralayıp/karşılaştırıp farklı sonuçları gösterme
- Gerçek before/after; kelimeyi karar dalına/sonuca taşıma
- Kategorileri ölçek+renkle ayırma; tanımı/mekanizmayı aşamalı açma
- Alakasız kelimeler arasında rastgele morph YOK — dönüşümün kendisi ilişkiyi açıklamalı

## Distorsiyon (seçici, ölçülü)
Variable weight/width · kontrollü perspektif/2.5D · elastik genişleme sadece stilistik vurguda ·
maskeli displacement, split-word, menteşeli bloklar · harf outline'ı ile şekil reveal'ı ·
hemen okunur yapıya çözülen scatter. Sürekli wobble/shake/pulse/melt YOK;
yerleşen yazı keskin ve doğru aralıklı.

## Hareket ve geçişler
- Çarpıcı biçimde pürüzsüz + hızlı; üst üste binen olaylar (ifade diyagrama dönüşürken
  sonraki etiket girer, grid yeniden çerçevelenir)
- Işınlanma, basamaklı hareket, font sıçraması, kararsız baseline, önemli metnin ani kaybı YOK
- **Geçişler tipografik olaylardan doğar:** dev kelime kameranın önünden geçip arkasında yeni
  kompozisyonu taşır · harf/noktalama maske olur · cümle ince çizgiye sıkışır → çizgi sonraki
  diyagrama açılır · tam ekran kelime sütunlara ayrılıp karşılaştırma olur · vurgulu ifade
  sonraki bölüm başlığına büyür · grid yeniden akıp anlam değiştirir · satır yol/grafik etiketi olur
- Tekrarlayan fade-to-black ve sahneyi sıfırlayan geçişler YOK
- Kamera: kısa push-in, kontrollü pan, katmanlı derinlik, ara sıra 2.5D — her hareket yeni bir şey gösterir
- Motion blur seyrek; okunmaz smear taklidi yok; ana ifadeler tanınacak kadar ekranda kalır
- Altyazı kılığındaki kinetik tipografi DEĞİL: hareket kelime/ifade/grafik-sistemi düzeyinde koreografi

## İnfografik entegrasyonu
Süreç timeline'ları, durum değişimi, dallanma/seçim, before/after, (gerçek veriyle) sıralama,
hassas oklar, anotasyonlu kartlar, faz/mekanizma, (savunulabilir) sayaçlar. Yazı ve grafik
BAĞLI BİR SİSTEM olarak birlikte hareket eder; dekoratif arka plan diyagramı yok.
Uydurma istatistik/veri/ürün ekranı yok; şematik görsel "ölçüm" gibi sunulmaz.

## Ritim
Kısa video: ~12–18 anlamlı beat, 4–5 ana kompozisyon. Okunur ama enerjik; kısa etki anları +
bilinçli duraklar. **Seslendirme varsa görsel değişimler konuşma ifadelerine hizalanır**
(bizdeki word-clock birebir bu). Sessiz videonun ritmi kaydın üstüne dayatılmaz.

## Teknik
- Tek yakalama yüzeyi: tüm yazı/maskeler/vektörler/grafikler final kareye kompozitlenir
  (Remotion'da her şey kompozisyon içinde = doğal olarak sağlanır)
- Sabit mantıksal tasarım koordinatları; çözünürlükten bağımsız ölçekleme; ani reflow yok
- Deterministik `renderAt(seconds)` eşdeğeri (Remotion frame modeli); dekoratif varyasyon seed'li
- Text geometri/ölçüm/maskeler cache'li; layout yerine transform; pahalı efektler hero anlarına saklı
- Birkaç muhteşem geçiş > yüzlerce ucuz efekt; performans sorununu fade-in'lere düşerek çözme YOK

## Ses (arama terimleri)
tight click (harf oturunca), soft impact (büyük kelime), delicate swish (maskeli reveal),
subtle rising sweep (scale değişimi), short accent (ilişki değişimi), clean transition sound
(yeniden düzenleme). Her harfe ses YOK.

## Bizdeki mevcut karşılıklar
Vault motorları (Roll/Stamp/Stack/WordCarousel) + Type/Chrome bileşenleri bu stilin
uygulanmış hali. Yeni videoda stil seçilirse token paleti ve sahne dili bu dosyaya göre kurulur.
