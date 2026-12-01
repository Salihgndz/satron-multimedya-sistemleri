# SATRON Multimedya Sistemleri – Web Sitesi

Adres: https://satronmultimedyasistemleri.com

Sade HTML, CSS ve JavaScript ile yazılmış, sunucu gerektirmeyen statik bir sitedir. GitHub Pages üzerinde yayınlanır.

## İlk kurulum (bir kez)

`kurulum.py` dosyasına PyCharm'da sağ tıklayıp **Run** deyin. Logo ve videolar `assets/` altına taşınır,
kullanılmayan eski dosyalar `_eski/` klasörüne alınır. Ardından `assets/js/config.js` içindeki telefonları doldurun.

## Klasör yapısı

```
├── index.html              Ana sayfa
├── yapilan_islemler.html   Hizmetler + örnek uygulama videoları
├── iletisim.html           Yetkililer, firma bilgileri, hızlı mesaj
├── 404.html                Bulunamayan sayfa
├── CNAME                   Özel alan adı (GitHub Pages)
├── robots.txt / sitemap.xml
└── assets/
    ├── css/style.css       Tüm tasarım
    ├── js/config.js        TELEFON, E-POSTA, YETKİLİLER, MARKALAR, VİDEOLAR
    ├── js/main.js          Menü, butonlar, galeri, form
    ├── img/                Logo, favicon, görseller
    └── video/              hero-yatay.mp4, hero-dikey.mp4, marka videoları
```

## Bilgileri güncellemek

Telefon numaraları, yetkili isimleri, e-posta, WhatsApp numarası, marka listesi ve örnek iş videoları
yalnızca `assets/js/config.js` dosyasından değiştirilir.

## Yeni örnek iş videosu eklemek

1. Videoyu `assets/video/` klasörüne koyun (küçük harf, boşluksuz isim; tercihen 5 MB altı).
2. `config.js` içindeki `isler` listesine bir satır ekleyin:

```js
{ baslik: "Fiat Egea Multimedya Ekran", marka: "Fiat", video: "assets/video/fiat-egea.mp4", poster: "" },
```
