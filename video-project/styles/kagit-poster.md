# STİL 3 — KÂĞIT POSTER (Paper Poster)

Kaynak: https://smokich.gosem.dev/stil/ ana sayfadaki stil prompt'u (birebir aşağıda)
+ yazarın craft sözleşmesi: github.com/ersinkoc/AI-Video-Factory → `packages/core/src/style-craft.ts` (`paper-poster`)
Not: Bu stilin sitede uzun (.txt) versiyonu yok; kısa prompt + craft sözleşmesi tam tanımdır.

**Öz:** Krem kâğıt üzerine basılmış poster. Düz mürekkep, büyük çizim, sakin ve premium.
Üç stilin en sakini — anlatıma eşlik eder, yarışmaz.
**Neye iyi:** kanal anlatımları, fikir videoları, tek büyük fikir, ağırbaşlı premium his.

## Site prompt'u (birebir, stil bölümü)
> Krem kâğıt üzerine basılmış poster. İnce, sabit kâğıt greni; düz mürekkep, çok az nokta.
> Renkler: krem #F3F0E6, koyu #111410, zeytin #68725F, lime #D5FA73. Lime yalnız vurgu ya da
> koyu alanın içinde. Kalın, dar başlıklar. Her fikir tek büyük illüstrasyonla anlatılır;
> illüstrasyonlar aynı mürekkeplerle basılmış gibi durur.
>
> Video bir anlatıma eşlik ediyor; görüntü takip edilebilecek kadar sakin kalsın. Çoğu sahne
> değişimi düz kesme ya da kamera hareketi olsun, özel geçişi birkaç büyük ana sakla.
> Ekrandaki yazılar Türkçe, okunurken sabit; cümleleri ekrana yazma.

## Palet (birebir)
| Rol | Hex |
|---|---|
| Krem (zemin) | `#F3F0E6` |
| Koyu mürekkep | `#111410` |
| Zeytin | `#68725F` |
| Lime (SADECE vurgu veya koyu alan içinde) | `#D5FA73` |

## MARKA PALETİ (üretimde kullanılan — kullanıcı kararı: hep mavi)
Site paleti rol referansıdır; üretimde rollerin mavi karşılıkları:
| Stil rolü | Marka rengi | Hex |
|---|---|---|
| Krem (zemin) | Pale Sky | `#EAF6FD` |
| Koyu mürekkep | Prussian | `#04214E` |
| Zeytin (soluk ikincil) | Slate | `#5B6E92` |
| Lime (SADECE vurgu veya koyu alan içinde) | Deep Sky | `#40BCF8` |

İllüstrasyonda üçüncü bir orta ton gerekirse Fresh Sky `#4EA3D9`; derin alan gerekirse
True Cobalt `#052B91`. Lime kuralı aynen geçerli: Deep Sky yalnız vurgu ya da koyu alan içinde.

## Malzeme ve yüzey
- İnce, SABİT kâğıt greni (hareket etmez, kareler arası değişmez)
- Düz mürekkep, çok az nokta; düz palet
- Vinyet / ışık gradyanı / sinematik grading YOK; boyutlu gölge YOK
- Tüm illüstrasyonlar AYNI mürekkeplerle basılmış gibi durur (baskı tutarlılığı)

## Kompozisyon ve illüstrasyon
- Her fikir = TEK büyük düz baskı hero illüstrasyon
- Tek hero + ölçülü lime vurgu + kısa sabit başlık
- Süreklilik: fikirler arasında AYNI basılı obje ve geometri korunur; sonraki ilişki onun
  etrafında kurulur — posteri değiştirip yeni kart açma YOK

## Tipografi
- Kalın, DAR (condensed) başlıklar — Arial Narrow / Impact sınıfı, weight ~800
- Kısa başlıklar: koyu mürekkep zeminde açık mürekkeple basılmış, gölgesiz
- "Land and hold": yerine oturur ve SABİT kalır; okunurken hareket yok
- Cümleleri ekrana yazma; kısa başlık + etiket yeter

## Hareket imzası (craft sözleşmesi)
- Giriş: `fade_in` ~0.4 s
- Fikir başına tek düz baskı hero + sakin destekli hareketler + okunur hold'lar
- Sahne değişimlerinin ÇOĞU düz kesme (direct cut) — sahne korunur
- Kamera hareketi SADECE açığa çıkan bir ilişkiyi göstermek için (motivated move)
- Idle drift (sebepsiz salınım) YOK; otomatik dekoratif geçişler YOK
- Özel/imzalı geçiş sadece birkaç büyük ana saklanır

## Kaçınılacaklar (craft sözleşmesi, birebir)
- Boyutlu kesik-kâğıt gölgeleri (o, Kesik Kâğıt stilinin dili — burada YASAK)
- Otomatik dekoratif sahne geçişleri
- Her karede rastgele gren
- Vinyet/ışık gradyanı, sinematik grading, idle drift

## Ses (malzemeye uygun, seyrek)
soft ink stamp, paper set-down, quiet whoosh, gentle tap. Baskı malzemesinin sakinliğiyle
uyumlu; büyük anlarda tek vurgu.

## Üç stil içindeki konum
En sakin, en "editoryal premium" stil. Anlatım yoğun, tek fikirli videolarda izleyiciyi
yormadan eşlik eder. Hızlı argüman/mit yıkma → Kinetik Tipografi; fiziksel süreç/mekanizma →
Kesik Kâğıt; büyük tek fikir + sakin premium → Kâğıt Poster.
