"""
SATRON | ATÖLYE VİDEOLARINI SİTEYE EKLE / GÜNCELLE
-----------------------------------------------------------------
Yeni video geldiğinde tek yapmanız gereken:
  1. Videoyu assets/video/ klasörüne koyun. Adı "Marka Model İşlem" düzeninde olsun:
        Renault Clio 4 multimedya ekran sistemi.mp4
        Ford Mondeo tesla ekran.mp4
     (Marka yazılmasa da model adından bulunur: "Megane 4 Tesla Ekran.mp4")
  2. PyCharm'da bu dosyaya sağ tıklayın -> Run 'videolari_guncelle'
  3. git add .  ->  git commit -m "Yeni videolar"  ->  git push

Script videoları siteye uygun adlara çevirir (küçük harf, boşluksuz) ve
assets/js/isler.js listesini baştan oluşturur. İstediğiniz kadar çalıştırabilirsiniz.
"""
from pathlib import Path
import json
import re
import sys
import unicodedata

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass

KOK = Path(__file__).resolve().parent
VIDEO = KOK / "assets" / "video"
KATALOG = KOK / "assets" / "js" / "araclar.js"
CIKTI = KOK / "assets" / "js" / "isler.js"
KORUNAN = {"hero-yatay", "hero-dikey"}
VIDEO_UZANTILARI = {".mp4", ".mov", ".m4v", ".webm", ".avi", ".mkv", ".3gp"}

# Dosya adında geçen kelime -> (sitede görünecek işlem adı, dosya adı kısaltması)
# Sıra önemlidir: üstteki önce denenir.
ISLEM_KURALLARI = [
    (["tesla"], "Tesla Tipi Dikey Ekran", "tesla-ekran"),
    (["carplay", "android auto"], "CarPlay & Android Auto", "carplay"),
    (["arac ici kamera", "dashcam", "yol kamerasi"], "Araç İçi Kamera", "arac-ici-kamera"),
    (["geri gorus", "geri vites", "kamera"], "Geri Görüş Kamerası", "geri-gorus-kamerasi"),
    (["park sensor"], "Park Sensörü", "park-sensoru"),
    (["ses sistemi", "hoparlor", "amfi", "subwoofer", "bass"], "Ses Sistemi", "ses-sistemi"),
    (["direksiyon"], "Direksiyon Kumandası Entegrasyonu", "direksiyon-kumandasi"),
    (["ambiyans", "aydinlatma"], "Ambiyans Aydınlatma", "ambiyans"),
    (["yazilim", "guncelleme"], "Yazılım & Güncelleme", "yazilim"),
    (["ariza", "onarim", "tamir"], "Arıza Tespiti & Onarım", "ariza-onarim"),
    (["multimedya", "ekran", "teyp", "radyo", "android"], "Multimedya Ekran Sistemi", "multimedya"),
]
ISLEM_BASLANGIC = {"tesla", "carplay", "android", "arac", "dashcam", "yol", "geri", "kamera", "park", "ses",
                   "hoparlor", "amfi", "subwoofer", "bass", "direksiyon", "ambiyans", "aydinlatma", "yazilim",
                   "guncelleme", "ariza", "onarim", "tamir", "multimedya", "ekran", "teyp", "radyo", "sistemi"}
MARKA_TAKMA = {"vw": "Volkswagen", "mercedes": "Mercedes-Benz", "benz": "Mercedes-Benz", "alfa": "Alfa Romeo",
               "range": "Land Rover", "landrover": "Land Rover", "citroen": "Citroën", "mini": "MINI"}


def sade(metin: str) -> str:
    metin = metin.replace("ı", "i").replace("İ", "i")
    metin = unicodedata.normalize("NFKD", metin)
    metin = "".join(c for c in metin if not unicodedata.combining(c)).lower()
    return re.sub(r"[^a-z0-9]+", " ", metin).strip()


def slug(metin: str) -> str:
    return sade(metin).replace(" ", "-")


def katalog_oku():
    ham = KATALOG.read_text(encoding="utf-8")
    ham = ham[ham.index("{"): ham.rindex("}") + 1]
    return json.loads(ham)["markalar"]


def ek_bicimle(parcalar):
    """['fd','6'] -> 'FD6', ['e'] -> 'E', ['2'] -> '2'"""
    sonuc, i = [], 0
    while i < len(parcalar):
        p = parcalar[i]
        if p.isalpha() and len(p) <= 3 and i + 1 < len(parcalar) and parcalar[i + 1].isdigit():
            sonuc.append(p.upper() + parcalar[i + 1]); i += 2; continue
        if p.isdigit():
            sonuc.append(p)
        elif len(p) <= 3 or any(ch.isdigit() for ch in p):
            sonuc.append(p.upper())
        else:
            sonuc.append(p.capitalize())
        i += 1
    return " ".join(sonuc)


def cozumle(ad: str, markalar: dict):
    kelimeler = sade(ad).split()
    duz = " ".join(kelimeler)

    # 1) İşlem
    islem = kisa = None
    for anahtarlar, isim, k in ISLEM_KURALLARI:
        if any(re.search(r"\b" + a + r"\b", duz) for a in anahtarlar):
            islem, kisa = isim, k
            break

    # 2) Marka (baştaki kelimeler)
    marka, bas = None, 0
    marka_sade = sorted(((sade(m).split(), m) for m in markalar), key=lambda x: -len(x[0]))
    for parca, m in marka_sade:
        if kelimeler[:len(parca)] == parca:
            if m == "Tesla" and len(kelimeler) > 1 and kelimeler[1] != "model":
                continue  # "Tesla ekran" bir işlemdir, marka değil
            marka, bas = m, len(parca)
            break
    if not marka and kelimeler and kelimeler[0] in MARKA_TAKMA:
        marka, bas = MARKA_TAKMA[kelimeler[0]], 1

    # Araç kısmı: işlem kelimelerinden önceki kelimeler
    son = len(kelimeler)
    for j in range(bas, len(kelimeler)):
        if kelimeler[j] in ISLEM_BASLANGIC and not (j == bas and kelimeler[j] == "tesla" and marka == "Tesla"):
            son = j
            break
    arac = kelimeler[bas:son]

    # 3) Model (en uzun eşleşme; marka yoksa tüm markalarda ara)
    adaylar = [(marka, mo) for mo in markalar.get(marka, [])] if marka else \
              [(m, mo) for m, liste in markalar.items() for mo in liste]
    model, uzunluk = None, 0
    for m, mo in adaylar:
        parca = sade(mo).split()
        if parca and arac[:len(parca)] == parca and len(parca) > uzunluk:
            model, uzunluk, marka = mo, len(parca), m
    if not model and arac:  # katalogda yoksa ilk kelimeyi model say
        model, uzunluk = arac[0].capitalize(), 1

    ek = ek_bicimle(arac[uzunluk:])
    return marka, model, ek, islem, kisa


def main():
    if not VIDEO.is_dir():
        print("assets/video klasörü bulunamadı."); return
    markalar = katalog_oku()
    isler, sorunlar, kullanilan = [], [], set()
    print("SATRON VİDEO GÜNCELLEME RAPORU\n" + "=" * 60)

    for dosya in sorted(VIDEO.iterdir(), key=lambda p: p.name.lower()):
        if not dosya.is_file() or dosya.suffix.lower() not in VIDEO_UZANTILARI or dosya.stem in KORUNAN:
            continue
        if dosya.suffix.lower() != ".mp4":
            sorunlar.append(f"{dosya.name}: {dosya.suffix} dosyası tarayıcılarda oynamayabilir, MP4'e çevrilmeli.")
            continue
        marka, model, ek, islem, kisa = cozumle(dosya.stem, markalar)
        if not marka or not model or not islem:
            eksik = ", ".join(x for x, v in (("marka", marka), ("model", model), ("işlem", islem)) if not v)
            sorunlar.append(f"{dosya.name}: {eksik} anlaşılamadı. Adı 'Marka Model İşlem' düzeninde yazın.")
            continue

        yeni = "-".join(p for p in (slug(marka), slug(model), slug(ek), kisa) if p)
        aday, n = yeni, 2
        while aday in kullanilan:
            aday, n = f"{yeni}-{n}", n + 1
        kullanilan.add(aday)
        hedef = VIDEO / f"{aday}.mp4"
        if dosya != hedef:
            if hedef.exists():
                sorunlar.append(f"{dosya.name}: {hedef.name} zaten var, atlandı."); continue
            dosya.rename(hedef)
            print(f"  ✓ {dosya.name}\n      -> {hedef.name}")

        baslik = f"{model} {ek}".strip()
        mb = hedef.stat().st_size / 1024 / 1024
        if mb > 95:
            sorunlar.append(f"{hedef.name}: {mb:.0f} MB — GitHub 100 MB üstünü kabul etmez, küçültülmeli.")
        elif mb > 30:
            sorunlar.append(f"{hedef.name}: {mb:.0f} MB — büyük, küçültülmesi önerilir.")
        isler.append({"marka": marka, "model": model, "baslik": baslik, "islem": islem,
                      "video": f"assets/video/{hedef.name}", "poster": ""})

    isler.sort(key=lambda i: (sade(i["marka"]), sade(i["baslik"])))
    CIKTI.write_text(
        "/* Bu dosya videolari_guncelle.py tarafından otomatik oluşturulur. Elle düzenlemeyin. */\n"
        "window.SATRON_ISLER = " + json.dumps(isler, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8")

    print("\nSİTEDE GÖRÜNECEK ÇALIŞMALAR")
    for i in isler:
        print(f"  {i['marka']:<12} | {i['baslik']:<14} | {i['islem']}")
    print(f"\n  Toplam {len(isler)} video  ->  assets/js/isler.js güncellendi")
    if sorunlar:
        print("\nDİKKAT")
        for s in sorunlar:
            print("  ! " + s)


if __name__ == "__main__":
    main()
