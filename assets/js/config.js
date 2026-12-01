/* =====================================================================
   SATRON | SİTE AYARLARI
   ---------------------------------------------------------------------
   Telefon, e-posta, yetkili isimleri, markalar ve örnek iş videoları
   YALNIZCA bu dosyadan değiştirilir. Sayfalar bu bilgileri otomatik
   olarak okur; HTML dosyalarına dokunmanıza gerek yoktur.
   "X" ile işaretli alanları gerçek bilgilerle değiştirin.
   ===================================================================== */

window.SATRON = {
    firmaAdi: "SATRON Multimedya Sistemleri",
    kisaAd: "SATRON",

    // Şirket e-postası (domaine bağlı kurumsal e-posta açıldığında güncelleyin)
    email: "info@satronmultimedyasistemleri.com",

    // Şirket internet adresi
    web: "https://satronmultimedyasistemleri.com",

    // Instagram kullanıcı adı (başında @ olmadan)
    instagram: "satronmultimedya",

    // WhatsApp butonlarının yazacağı numara (yetkililerden birinin numarası)
    // Ülke koduyla, boşluksuz: 905321234567
    whatsapp: "905324706454",

    // Boş bırakılırsa sitede gösterilmez
    adres: "Mehmet Akif, Uzay Sk. 25 34307 Küçükçekmece/İstanbul, Türkiye",
    calismaSaatleri: "24 Saat Açık",          // örn: "Pazartesi – Cumartesi | 09:00 – 19:00"
    haritaLinki: "https://maps.app.goo.gl/HYuUCNtBHV5tQMbs6",  // Google Haritalar paylaş linki

    // İki yetkili – unvanlar aynı
    yetkililer: [
        { ad: "Onur Doğan", unvan: "Firma Yetkilisi", telefon: "+90 532 470 64 54" },
        { ad: "Cihat", unvan: "Firma Yetkilisi", telefon: "+90 5XX XXX XX XX" }
    ],

    // "Hizmet verdiğimiz markalar" şeridi
    markalar: [
        "Renault", "Fiat", "Ford", "Opel", "Chevrolet", "Volkswagen",
        "Toyota", "Hyundai", "Peugeot", "Citroën", "Dacia", "Honda",
        "Kia", "Nissan", "Skoda", "Seat"
    ],

    // Yapılan İşlemler > Örnek Uygulamalar
    // video: assets/video klasöründeki dosya | poster: önizleme görseli (isteğe bağlı)
    isler: [
        { baslik: "Chevrolet Multimedya Uygulaması", marka: "Chevrolet", video: "assets/video/chevrolet.mp4", poster: "" },
        { baslik: "Ford Multimedya Uygulaması",      marka: "Ford",      video: "assets/video/ford.mp4",      poster: "" },
        { baslik: "Opel Multimedya Uygulaması",      marka: "Opel",      video: "assets/video/opel.mp4",      poster: "" },
        { baslik: "Renault Multimedya Uygulaması",   marka: "Renault",   video: "assets/video/renault.mp4",   poster: "" }
    ]
};
