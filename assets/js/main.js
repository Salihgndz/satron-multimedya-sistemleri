/* =====================================================================
   SATRON | ORTAK SCRIPT
   Tüm sayfalarda çalışır. Bilgiler assets/js/config.js dosyasından gelir.
   ===================================================================== */
(function () {
    "use strict";

    const C = window.SATRON || {};
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

    /* ---------------- YARDIMCI FONKSİYONLAR ---------------- */
    const telHref = (t) => "tel:" + String(t || "").replace(/[^\d+]/g, "");
    const waHref = (n, msg) =>
        "https://wa.me/" + String(n || "").replace(/\D/g, "") + (msg ? "?text=" + encodeURIComponent(msg) : "");
    const igHref = () => "https://www.instagram.com/" + (C.instagram || "") + "/";
    const webGorunen = () => String(C.web || "").replace(/^https?:\/\//, "").replace(/\/$/, "");
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    /* ---------------- İKONLAR (özgün, çizgi stili) ---------------- */
    const IKON = {
        tel: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
        mesaj: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 18.8L4 20z"/><path d="M9 10h6M9 13h4"/>',
        mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
        kamera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
        web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
        kopya: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
        tamam: '<path d="m5 12 5 5 9-10"/>',
        konum: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
        saat: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        ekran: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 8h6M7 11h4"/><circle cx="16.5" cy="10.5" r="2"/><path d="M8 20h8"/>',
        park: '<path d="M3 18a9 9 0 0 1 18 0"/><path d="M7 18a5 5 0 0 1 10 0"/><circle cx="12" cy="18" r="1.2"/>',
        hoparlor: '<rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="14" r="4"/><circle cx="12" cy="6.5" r="1.5"/>',
        baglanti: '<rect x="5" y="2" width="9" height="16" rx="2"/><path d="M9 15h1"/><path d="M17 8a4 4 0 0 1 0 6M19.5 5.5a7.5 7.5 0 0 1 0 11"/>',
        isik: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
        direksiyon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M3.5 10.5 9.6 12M14.4 12l6.1-1.5M12 14.5V21"/>',
        navigasyon: '<path d="m3 11 18-8-8 18-2-8z"/>',
        dashcam: '<rect x="2" y="7" width="14" height="10" rx="2"/><path d="m16 11 6-3v8l-6-3"/>',
        anahtar: '<path d="M15 3a5 5 0 0 0-4.6 6.9L3 17.3V21h3.7l7.4-7.4A5 5 0 0 0 21 9l-3 3-3-1-1-3 3-3a5 5 0 0 0-2-2z"/>',
        kalkan: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
        kablo: '<path d="M4 3v6a4 4 0 0 0 4 4h8a4 4 0 0 1 4 4v4"/><circle cx="4" cy="3" r="1"/><circle cx="20" cy="21" r="1"/>',
        guncelle: '<path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/>',
        ok: '<path d="M5 12h14M13 6l6 6-6 6"/>',
        sesAcik: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
        sesKapali: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="m17 9 5 6M22 9l-5 6"/>',
        oynat: '<path d="M7 4v16l13-8z"/>',
        arac: '<path d="M3 16v-4l2-5h14l2 5v4"/><path d="M3 16h18v3H3z"/><circle cx="7" cy="16" r="1.3"/><circle cx="17" cy="16" r="1.3"/>',
        filtre: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
        kapat: '<path d="M6 6l12 12M18 6 6 18"/>',
        sol: '<path d="M15 5l-7 7 7 7"/>',
        sag: '<path d="M9 5l7 7-7 7"/>'
    };
    const ikonSvg = (ad) =>
        '<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
        (IKON[ad] || "") + "</svg>";

    function ikonlariYerlestir(kok = document) {
        $$("i[data-ikon]", kok).forEach((el) => {
            el.outerHTML = ikonSvg(el.dataset.ikon);
        });
    }

    /* ---------------- BİLGİLERİ SAYFAYA BAĞLA ---------------- */
    function metinDegeri(anahtar) {
        const y = C.yetkililer || [];
        switch (anahtar) {
            case "email": return C.email;
            case "web": return webGorunen();
            case "instagram": return "@" + C.instagram;
            case "firma": return C.firmaAdi;
            case "adres": return C.adres;
            case "saat": return C.calismaSaatleri;
            case "tel0": return y[0] && y[0].telefon;
            case "tel1": return y[1] && y[1].telefon;
            case "yil": return String(new Date().getFullYear());
            default: return "";
        }
    }

    function linkDegeri(anahtar) {
        const y = C.yetkililer || [];
        switch (anahtar) {
            case "tel0": return y[0] ? telHref(y[0].telefon) : "";
            case "tel1": return y[1] ? telHref(y[1].telefon) : "";
            case "wa": return waHref(C.whatsapp, "Merhaba, aracım için multimedya sistemleri hakkında bilgi almak istiyorum.");
            case "mail": return "mailto:" + C.email + "?subject=" + encodeURIComponent("Bilgi Talebi");
            case "ig": return igHref();
            case "web": return C.web;
            case "harita": return C.haritaLinki;
            default: return "";
        }
    }

    function bilgileriBagla() {
        $$("[data-text]").forEach((el) => {
            const v = metinDegeri(el.dataset.text);
            if (v) el.textContent = v;
        });
        $$("[data-link]").forEach((el) => {
            const v = linkDegeri(el.dataset.link);
            if (!v) return;
            el.setAttribute("href", v);
            if (/^https?:/.test(v)) {
                el.setAttribute("target", "_blank");
                el.setAttribute("rel", "noopener");
            }
        });
        // Değeri boş olan alanları gizle (adres, çalışma saatleri, harita)
        $$("[data-goster]").forEach((el) => {
            const k = el.dataset.goster;
            const dolu = k === "harita" ? C.haritaLinki : metinDegeri(k);
            if (!dolu) el.hidden = true;
        });
    }

    /* ---------------- YETKİLİ KARTLARI ---------------- */
    function yetkilileriCiz() {
        const kutu = $("#yetkililer");
        if (!kutu) return;
        kutu.innerHTML = (C.yetkililer || []).map((p) => {
            const harf = (p.ad || "?").trim().charAt(0).toLocaleUpperCase("tr-TR");
            const wa = waHref(p.telefon, "Merhaba " + p.ad + ", bilgi almak istiyorum.");
            return (
                '<article class="yetkili-kart reveal">' +
                    '<div class="yetkili-ust">' +
                        '<span class="yetkili-harf" aria-hidden="true">' + esc(harf) + "</span>" +
                        "<div>" +
                            "<h3>" + esc(p.ad) + "</h3>" +
                            '<p class="unvan">' + esc(p.unvan) + "</p>" +
                        "</div>" +
                    "</div>" +
                    '<a class="yetkili-tel" href="' + telHref(p.telefon) + '">' + ikonSvg("tel") + "<span>" + esc(p.telefon) + "</span></a>" +
                    '<div class="buton-satir">' +
                        '<a class="btn btn-ana" href="' + telHref(p.telefon) + '">' + ikonSvg("tel") + "Ara</a>" +
                        '<a class="btn btn-cizgi" href="' + wa + '" target="_blank" rel="noopener">' + ikonSvg("mesaj") + "WhatsApp</a>" +
                    "</div>" +
                "</article>"
            );
        }).join("");
    }

    /* ---------------- MARKA ŞERİTLERİ ---------------- */
    function markalariCiz() {
        const m = C.markalar || [];
        $$("[data-markalar]").forEach((kutu) => {
            const chip = m.map((x) => '<span class="marka-chip">' + esc(x) + "</span>").join("");
            if (kutu.dataset.markalar === "kayan") {
                // Sonsuz kayma için iki kopya
                kutu.innerHTML = '<div class="kayan-ic">' + chip + chip + "</div>";
            } else {
                kutu.innerHTML = chip;
            }
        });
    }

    /* ---------------- ÖRNEK İŞLER: YANA KAYDIRMALI GALERİ + FİLTRE ---------------- */
    // Video listesi assets/js/isler.js (videolari_guncelle.py üretir), katalog assets/js/araclar.js
    function scriptYukle(src) {
        return new Promise((ok) => {
            const s = document.createElement("script");
            s.src = src;
            s.onload = () => ok(true);
            s.onerror = () => ok(false);
            document.head.appendChild(s);
        });
    }

    const trSirala = (a, b) => String(a).localeCompare(String(b), "tr", { numeric: true, sensitivity: "base" });

    function isleriCiz() {
        const serit = $("#isler-grid");
        const arac = $("#isler-filtre");
        if (!serit) return;
        Promise.all([scriptYukle("assets/js/araclar.js"), scriptYukle("assets/js/isler.js")]).then(() => galeriKur(serit, arac));
    }

    function galeriKur(serit, arac) {
        const KAT = window.SATRON_ARACLAR || { markalar: {}, islemler: [] };
        const isler = (Array.isArray(window.SATRON_ISLER) && window.SATRON_ISLER.length ? window.SATRON_ISLER : (C.isler || []))
            .map((i) => ({
                marka: i.marka || "",
                model: i.model || "",
                baslik: i.baslik || i.model || "",
                islem: i.islem || "",
                video: i.video,
                poster: i.poster || ""
            }));

        serit.className = "is-serit";
        serit.setAttribute("tabindex", "0");
        serit.setAttribute("aria-label", "Atölye çalışmaları, yana kaydırın");

        // Hiç video yoksa: "yakında" kartı
        if (isler.length === 0) {
            if (arac) arac.hidden = true;
            serit.className = "is-grid";
            serit.innerHTML =
                '<div class="is-bos">' + ikonSvg("dashcam") +
                "<h3>Yeni uygulama videolarımız hazırlanıyor</h3>" +
                "<p>Çok yakında burada olacak. Bu sürede çalışmalarımızı Instagram hesabımızdan takip edebilirsiniz.</p>" +
                "</div>";
            return;
        }

        // --- Katalog: tüm markalar + videolardaki markalar ---
        const markaModelleri = {};
        Object.keys(KAT.markalar || {}).forEach((m) => { markaModelleri[m] = new Set(KAT.markalar[m]); });
        isler.forEach((i) => {
            if (!markaModelleri[i.marka]) markaModelleri[i.marka] = new Set();
            if (i.model) markaModelleri[i.marka].add(i.model);
        });
        const tumMarkalar = Object.keys(markaModelleri).sort(trSirala);
        const tumIslemler = Array.from(new Set((KAT.islemler || []).concat(isler.map((i) => i.islem)).filter(Boolean)));

        const uygun = (i, f) =>
            (!f.marka || i.marka === f.marka) &&
            (!f.model || i.model === f.model) &&
            (!f.islem || i.islem === f.islem);
        const say = (f) => isler.filter((i) => uygun(i, f)).length;

        let secim = { marka: "", model: "", islem: "" };   // uygulanmış filtre
        let taslak = { ...secim };                          // paneldeki seçim
        let aktifSekme = "marka";

        // --- Üst çubuk + panel iskeleti ---
        arac.className = "isler-arac";
        arac.removeAttribute("role");
        arac.innerHTML =
            '<div class="arac-sol">' +
                '<button type="button" class="btn btn-cizgi filtre-ac" aria-expanded="false" aria-controls="filtre-panel">' +
                    ikonSvg("filtre") + "<span>Filtrele</span><b class=\"rozet\" hidden></b></button>" +
                '<div class="aktif-filtreler"></div>' +
            "</div>" +
            '<div class="arac-sag">' +
                '<span class="sonuc-sayisi" aria-live="polite"></span>' +
                '<button type="button" class="ok-btn" data-yon="-1" aria-label="Önceki çalışmalar">' + ikonSvg("sol") + "</button>" +
                '<button type="button" class="ok-btn" data-yon="1" aria-label="Sonraki çalışmalar">' + ikonSvg("sag") + "</button>" +
            "</div>";

        const panel = document.createElement("div");
        panel.className = "filtre-panel";
        panel.id = "filtre-panel";
        panel.hidden = true;
        panel.innerHTML =
            '<div class="panel-ust"><strong>Çalışmaları filtrele</strong>' +
                '<button type="button" class="panel-kapat" aria-label="Kapat">' + ikonSvg("kapat") + "</button></div>" +
            '<div class="panel-sekmeler" role="tablist">' +
                '<button type="button" role="tab" data-sekme="marka">Marka<small></small></button>' +
                '<button type="button" role="tab" data-sekme="model">Model<small></small></button>' +
                '<button type="button" role="tab" data-sekme="islem">İşlem<small></small></button>' +
            "</div>" +
            '<div class="panel-sutunlar">' +
                '<div class="sutun" data-sutun="marka"><div class="sutun-baslik">Marka</div><ul class="secenekler" role="listbox" aria-label="Marka"></ul></div>' +
                '<div class="sutun" data-sutun="model"><div class="sutun-baslik">Model</div><ul class="secenekler" role="listbox" aria-label="Model"></ul></div>' +
                '<div class="sutun" data-sutun="islem"><div class="sutun-baslik">İşlem</div><ul class="secenekler" role="listbox" aria-label="İşlem"></ul></div>' +
            "</div>" +
            '<div class="panel-alt">' +
                '<button type="button" class="btn btn-koyu panel-temizle">Temizle</button>' +
                '<button type="button" class="btn btn-ana panel-uygula"></button>' +
            "</div>";
        arac.after(panel);
        const perde = document.createElement("div");
        perde.className = "filtre-perde";
        perde.hidden = true;
        document.body.appendChild(perde);

        const acBtn = $(".filtre-ac", arac);

        // --- Seçenek listeleri ---
        function secenek(deger, etiket, adet, secili, pasif) {
            return '<li><button type="button" role="option" class="secenek' + (secili ? " secili" : "") + (adet === 0 ? " bos" : "") + '"' +
                ' data-deger="' + esc(deger) + '" aria-selected="' + secili + '"' + (pasif ? " disabled" : "") + ">" +
                "<span>" + esc(etiket) + "</span>" +
                (adet !== null ? '<em class="adet">' + (adet > 0 ? adet + " video" : "—") + "</em>" : "") +
                "</button></li>";
        }

        function paneliCiz() {
            const mListe = $('[data-sutun="marka"] .secenekler', panel);
            mListe.innerHTML = secenek("", "Tüm markalar", say({ ...taslak, marka: "", model: "" }), !taslak.marka) +
                tumMarkalar.map((m) => secenek(m, m, say({ marka: m, model: "", islem: taslak.islem }), taslak.marka === m)).join("");

            const moSutun = $('[data-sutun="model"]', panel);
            const moListe = $(".secenekler", moSutun);
            if (!taslak.marka) {
                moSutun.classList.add("kilitli");
                moListe.innerHTML = '<li class="kilit-not">' + ikonSvg("arac") + "<span>Model seçmek için önce marka seçin.</span></li>";
            } else {
                moSutun.classList.remove("kilitli");
                const modeller = Array.from(markaModelleri[taslak.marka] || []).sort(trSirala);
                moListe.innerHTML = secenek("", "Tüm " + taslak.marka + " modelleri", say({ ...taslak, model: "" }), !taslak.model) +
                    modeller.map((mo) => secenek(mo, mo, say({ ...taslak, model: mo }), taslak.model === mo)).join("");
            }

            const iListe = $('[data-sutun="islem"] .secenekler', panel);
            iListe.innerHTML = secenek("", "Tüm işlemler", say({ ...taslak, islem: "" }), !taslak.islem) +
                tumIslemler.map((is) => secenek(is, is, say({ ...taslak, islem: is }), taslak.islem === is)).join("");

            // Sekmeler (telefon görünümü)
            $$(".panel-sekmeler [data-sekme]", panel).forEach((b) => {
                const k = b.dataset.sekme;
                b.classList.toggle("aktif", k === aktifSekme);
                b.setAttribute("aria-selected", String(k === aktifSekme));
                b.disabled = k === "model" && !taslak.marka;
                $("small", b).textContent = taslak[k] || "";
            });
            $$(".sutun", panel).forEach((s) => s.classList.toggle("aktif", s.dataset.sutun === aktifSekme));

            const n = say(taslak);
            const u = $(".panel-uygula", panel);
            u.textContent = n > 0 ? n + " çalışmayı göster" : "Sonucu göster";
        }

        panel.addEventListener("click", (e) => {
            const sek = e.target.closest("[data-sekme]");
            if (sek && !sek.disabled) { aktifSekme = sek.dataset.sekme; paneliCiz(); return; }
            const b = e.target.closest(".secenek");
            if (!b || b.disabled) return;
            const tur = b.closest(".sutun").dataset.sutun;
            const deger = b.dataset.deger;
            if (tur === "marka") {
                if (taslak.marka !== deger) taslak.model = "";
                taslak.marka = deger;
                if (deger) aktifSekme = "model";
            } else if (tur === "model") {
                taslak.model = deger;
                aktifSekme = "islem";
            } else {
                taslak.islem = deger;
            }
            const kaydirma = $$(".secenekler", panel).map((l) => l.scrollTop);
            paneliCiz();
            $$(".secenekler", panel).forEach((l, i) => { l.scrollTop = kaydirma[i]; });
        });

        function paneliAc() {
            taslak = { ...secim };
            aktifSekme = "marka";
            paneliCiz();
            panel.hidden = false;
            perde.hidden = false;
            acBtn.setAttribute("aria-expanded", "true");
            document.body.classList.add("filtre-acik");
            const secili = $('[data-sutun="marka"] .secili', panel);
            if (secili) secili.scrollIntoView({ block: "nearest" });
        }
        function paneliKapat() {
            panel.hidden = true;
            perde.hidden = true;
            acBtn.setAttribute("aria-expanded", "false");
            document.body.classList.remove("filtre-acik");
        }
        acBtn.addEventListener("click", () => (panel.hidden ? paneliAc() : paneliKapat()));
        $(".panel-kapat", panel).addEventListener("click", paneliKapat);
        perde.addEventListener("click", paneliKapat);
        document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) paneliKapat(); });
        document.addEventListener("click", (e) => {
            // composedPath: tıklanan seçenek yeniden çizilip sayfadan kalksa bile panelin içinde sayılır
            const yol = e.composedPath ? e.composedPath() : [];
            if (panel.hidden || yol.includes(panel) || yol.includes(acBtn)) return;
            if (window.matchMedia("(min-width: 769px)").matches) paneliKapat();
        });
        $(".panel-temizle", panel).addEventListener("click", () => { taslak = { marka: "", model: "", islem: "" }; aktifSekme = "marka"; paneliCiz(); });
        $(".panel-uygula", panel).addEventListener("click", () => { secim = { ...taslak }; paneliKapat(); seridiCiz(); });

        // --- Aktif filtre etiketleri ---
        function etiketleriCiz() {
            const kutu = $(".aktif-filtreler", arac);
            const parca = [];
            if (secim.marka) parca.push(["marka", secim.marka]);
            if (secim.model) parca.push(["model", secim.model]);
            if (secim.islem) parca.push(["islem", secim.islem]);
            kutu.innerHTML = parca.map(([k, v]) =>
                '<button type="button" class="filtre-etiket" data-kaldir="' + k + '" aria-label="' + esc(v) + ' filtresini kaldır">' +
                esc(v) + ikonSvg("kapat") + "</button>").join("");
            const rozet = $(".rozet", acBtn);
            rozet.hidden = parca.length === 0;
            rozet.textContent = parca.length;
        }
        arac.addEventListener("click", (e) => {
            const t = e.target.closest("[data-kaldir]");
            if (!t) return;
            const k = t.dataset.kaldir;
            secim[k] = "";
            if (k === "marka") secim.model = "";
            seridiCiz();
        });

        // --- Kartlar ---
        let gozlemci = null;
        function seridiCiz() {
            const liste = isler.filter((i) => uygun(i, secim))
                .sort((a, b) => trSirala(a.marka, b.marka) || trSirala(a.baslik, b.baslik));
            etiketleriCiz();
            const ozet = [secim.marka, secim.model, secim.islem].filter(Boolean).join(" · ");
            $(".sonuc-sayisi", arac).textContent = liste.length + " çalışma" + (ozet ? "" : "");

            if (liste.length === 0) {
                const arac_ = [secim.marka, secim.model].filter(Boolean).join(" ") || "aracım";
                const msj = "Merhaba, " + arac_ + " için " + (secim.islem || "multimedya sistemleri") + " hakkında bilgi almak istiyorum.";
                serit.innerHTML =
                    '<div class="is-bos-sonuc">' + ikonSvg("arac") +
                    "<h3>Bu seçim için henüz video yok</h3>" +
                    "<p><strong>" + esc(ozet) + "</strong> için de uygulama yapıyoruz. Uygunluk ve fiyat bilgisi için bize yazın.</p>" +
                    '<div class="buton-satir">' +
                        '<a class="btn btn-ana" href="' + waHref(C.whatsapp, msj) + '" target="_blank" rel="noopener">' + ikonSvg("mesaj") + "WhatsApp'tan sor</a>" +
                        '<button type="button" class="btn btn-koyu bos-temizle">Filtreyi temizle</button>' +
                    "</div></div>";
                $(".bos-temizle", serit).addEventListener("click", () => { secim = { marka: "", model: "", islem: "" }; seridiCiz(); });
                oklariGuncelle();
                return;
            }

            serit.innerHTML = liste.map((i) => {
                const ad = [i.marka, i.baslik, i.islem].filter(Boolean).join(" – ");
                return (
                    '<article class="is-kart" data-marka="' + esc(i.marka) + '">' +
                        '<div class="is-medya">' +
                            '<video controls playsinline preload="none" aria-label="' + esc(ad) + '"' +
                                (i.poster ? ' poster="' + esc(i.poster) + '"' : "") +
                                ' data-src="' + esc(i.video) + '"></video>' +
                            '<div class="is-yok">' + ikonSvg("oynat") + "<span>Video yüklenemedi</span></div>" +
                        "</div>" +
                        '<div class="is-bilgi">' +
                            '<span class="is-marka">' + esc(i.marka) + "</span>" +
                            "<h3>" + esc(i.baslik) + "</h3>" +
                            (i.islem ? '<span class="is-islem">' + esc(i.islem) + "</span>" : "") +
                        "</div>" +
                    "</article>"
                );
            }).join("");
            serit.scrollLeft = 0;

            const videolar = $$("video", serit);
            videolar.forEach((v) => {
                v.addEventListener("error", () => v.closest(".is-medya").classList.add("video-yok"));
                v.addEventListener("play", () => videolar.forEach((o) => o !== v && o.pause()));
            });

            // Görünür olan (ve yanındaki) videoları yükle, görünmeyenleri durdur
            if (gozlemci) gozlemci.disconnect();
            if ("IntersectionObserver" in window) {
                gozlemci = new IntersectionObserver((girdiler) => {
                    girdiler.forEach((g) => {
                        const v = g.target;
                        if (g.isIntersecting) {
                            if (!v.getAttribute("src")) { v.preload = "metadata"; v.src = v.dataset.src + "#t=0.1"; }
                        } else if (!v.paused) {
                            v.pause();
                        }
                    });
                }, { root: serit, rootMargin: "0px 400px" });
                videolar.forEach((v) => gozlemci.observe(v));
            } else {
                videolar.forEach((v) => { v.preload = "metadata"; v.src = v.dataset.src + "#t=0.1"; });
            }
            oklariGuncelle();
        }

        // --- Ok butonları ---
        const oklar = $$(".ok-btn", arac);
        function oklariGuncelle() {
            const max = serit.scrollWidth - serit.clientWidth - 2;
            oklar[0].disabled = serit.scrollLeft <= 2;
            oklar[1].disabled = serit.scrollLeft >= max;
        }
        oklar.forEach((b) => b.addEventListener("click", () => {
            serit.scrollBy({ left: Number(b.dataset.yon) * serit.clientWidth * 0.85, behavior: "smooth" });
        }));
        serit.addEventListener("scroll", oklariGuncelle, { passive: true });
        window.addEventListener("resize", oklariGuncelle);

        seridiCiz();
    }

    /* ---------------- MENÜ ---------------- */
    function menu() {
        const btn = $("#menuToggle");
        const nav = $("#nav-menu");
        if (!btn || !nav) return;
        const kapat = () => {
            btn.classList.remove("active");
            nav.classList.remove("active");
            document.body.classList.remove("menu-acik");
            btn.setAttribute("aria-expanded", "false");
        };
        btn.addEventListener("click", () => {
            const acik = !nav.classList.contains("active");
            btn.classList.toggle("active", acik);
            nav.classList.toggle("active", acik);
            document.body.classList.toggle("menu-acik", acik);
            btn.setAttribute("aria-expanded", String(acik));
        });
        $$("a", nav).forEach((a) => a.addEventListener("click", kapat));
        document.addEventListener("keydown", (e) => e.key === "Escape" && kapat());
        window.matchMedia("(min-width: 901px)").addEventListener("change", (e) => e.matches && kapat());
    }

    /* ---------------- HEADER KAYDIRMA EFEKTİ ---------------- */
    function headerKaydir() {
        const h = $("header.site-header");
        if (!h) return;
        const f = () => h.classList.toggle("kaydi", window.scrollY > 40);
        f();
        window.addEventListener("scroll", f, { passive: true });
    }

    /* ---------------- HERO VİDEO (mobil dikey / masaüstü yatay) ---------------- */
    function heroVideo() {
        const v = $("#hero-video");
        if (!v) return;

        // Mobil tarayıcılar yalnızca SESSİZ ve SAYFA İÇİ videoyu otomatik oynatır
        v.muted = true;
        v.defaultMuted = true;
        v.setAttribute("muted", "");
        v.playsInline = true;
        v.setAttribute("playsinline", "");
        v.setAttribute("webkit-playsinline", "");
        v.loop = true;

        const masaustuSrc = v.dataset.srcMasaustu;
        const mobilSrc = v.dataset.srcMobil;
        const mobil = window.matchMedia("(max-width: 768px)").matches;
        let kullaniciDurdurdu = false;

        const oynat = () => {
            if (kullaniciDurdurdu) return;
            const p = v.play();
            if (p && p.catch) p.catch(() => { /* engellendi: ilk dokunuşta tekrar denenecek */ });
        };

        // Video yüklenip oynatılabilir olduğu anda başlat
        v.addEventListener("loadeddata", oynat);
        v.addEventListener("canplay", oynat);

        // Mobil (dikey) video yoksa masaüstü videoya geç ve YENİDEN başlat
        v.addEventListener("error", () => {
            if (v.getAttribute("src") === mobilSrc && masaustuSrc) {
                v.src = masaustuSrc;
                v.load();
                oynat();
            }
        });

        v.src = mobil && mobilSrc ? mobilSrc : masaustuSrc;
        v.load();
        oynat();

        // Güç tasarrufu modu vb. otomatik oynatmayı engellerse: sayfaya ilk dokunuşta başlat
        const olaylar = ["touchend", "pointerup", "click", "keydown"];
        const ilkDokunus = () => {
            if (v.paused) oynat();
            olaylar.forEach((o) => document.removeEventListener(o, ilkDokunus));
        };
        olaylar.forEach((o) => document.addEventListener(o, ilkDokunus, { passive: true }));

        // Başka sekmeden/uygulamadan dönülünce kaldığı yerden devam et
        document.addEventListener("visibilitychange", () => {
            if (document.visibilityState === "visible" && v.paused) oynat();
        });

        const sesBtn = $("#sound-btn");
        if (sesBtn) {
            sesBtn.addEventListener("click", () => {
                v.muted = !v.muted;
                kullaniciDurdurdu = false;
                oynat();
                sesBtn.innerHTML = (v.muted ? ikonSvg("sesKapali") + "<span>Sesi Aç</span>" : ikonSvg("sesAcik") + "<span>Sesi Kapat</span>");
                sesBtn.setAttribute("aria-pressed", String(!v.muted));
            });
        }
    }

    /* ---------------- AÇILIŞ EKRANI (sadece ilk ziyarette, en fazla 1,6 sn) ---------------- */
    function loader() {
        const l = $("#loader");
        if (!l) return;
        let gordu = false;
        try { gordu = sessionStorage.getItem("satron-acilis") === "1"; } catch (e) {}
        const gizle = () => {
            l.classList.add("gizle");
            setTimeout(() => l.remove(), 600);
            try { sessionStorage.setItem("satron-acilis", "1"); } catch (e) {}
        };
        if (gordu) { l.remove(); return; }
        setTimeout(gizle, 1600);
    }

    /* ---------------- KOPYALA BUTONLARI ---------------- */
    function kopyala() {
        $$("[data-kopyala]").forEach((b) => {
            b.addEventListener("click", async () => {
                const v = metinDegeri(b.dataset.kopyala);
                try {
                    await navigator.clipboard.writeText(v);
                } catch (e) {
                    const t = document.createElement("textarea");
                    t.value = v; document.body.appendChild(t); t.select();
                    try { document.execCommand("copy"); } catch (e2) {}
                    t.remove();
                }
                bildirim("Kopyalandı: " + v);
            });
        });
    }

    let bildirimZamani;
    function bildirim(metin) {
        let t = $("#bildirim");
        if (!t) {
            t = document.createElement("div");
            t.id = "bildirim";
            t.setAttribute("role", "status");
            document.body.appendChild(t);
        }
        t.textContent = metin;
        t.classList.add("goster");
        clearTimeout(bildirimZamani);
        bildirimZamani = setTimeout(() => t.classList.remove("goster"), 2200);
    }

    /* ---------------- HIZLI MESAJ FORMU (sunucu gerekmez) ---------------- */
    function mesajFormu() {
        const f = $("#mesaj-formu");
        if (!f) return;
        const metniOlustur = () => {
            const d = new FormData(f);
            const satirlar = [
                "Ad Soyad: " + (d.get("ad") || ""),
                "Telefon: " + (d.get("telefon") || ""),
                "Araç (marka/model/yıl): " + (d.get("arac") || ""),
                "İlgilenilen hizmet: " + (d.get("hizmet") || ""),
                "",
                String(d.get("mesaj") || "")
            ];
            return satirlar.join("\n");
        };
        f.addEventListener("submit", (e) => {
            e.preventDefault();
            if (!f.reportValidity()) return;
            const yol = e.submitter ? e.submitter.value : "mail";
            const metin = metniOlustur();
            if (yol === "wa") {
                window.open(waHref(C.whatsapp, metin), "_blank", "noopener");
            } else {
                const konu = "Web Sitesi Bilgi Talebi – " + (new FormData(f).get("hizmet") || "Genel");
                window.location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent(konu) + "&body=" + encodeURIComponent(metin);
            }
        });
    }

    /* ---------------- KAYDIRINCA BELİRME ANİMASYONU ---------------- */
    function belirme() {
        const el = $$(".reveal");
        if (!("IntersectionObserver" in window)) { el.forEach((x) => x.classList.add("gorunur")); return; }
        const io = new IntersectionObserver((girdiler) => {
            girdiler.forEach((g) => {
                if (g.isIntersecting) { g.target.classList.add("gorunur"); io.unobserve(g.target); }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
        el.forEach((x) => io.observe(x));
    }

    /* ---------------- GOOGLE İÇİN İŞLETME BİLGİSİ (Schema.org) ---------------- */
    function yapisalVeri() {
        const veri = {
            "@context": "https://schema.org",
            "@type": "AutomotiveBusiness",
            name: C.firmaAdi,
            url: C.web,
            email: C.email,
            telephone: (C.yetkililer || []).map((p) => p.telefon),
            sameAs: [igHref()],
            image: C.web + "/assets/img/og-gorsel.png"
        };
        if (C.adres) veri.address = C.adres;
        if (C.calismaSaatleri) veri.openingHours = C.calismaSaatleri;
        const s = document.createElement("script");
        s.type = "application/ld+json";
        s.textContent = JSON.stringify(veri);
        document.head.appendChild(s);
    }

    /* ---------------- LOGO YÜKLENEMEZSE YAZI LOGO ---------------- */
    function logoYedek() {
        $$("img.logo-img").forEach((img) => {
            const yedek = () => img.closest(".logo").classList.add("logo-yazi");
            img.addEventListener("error", yedek);
            if (img.complete && img.naturalWidth === 0) yedek();
        });
    }

    /* ---------------- BAŞLAT ---------------- */
    document.addEventListener("DOMContentLoaded", () => {
        yetkilileriCiz();
        markalariCiz();
        isleriCiz();
        ikonlariYerlestir();
        bilgileriBagla();
        menu();
        headerKaydir();
        heroVideo();
        loader();
        kopyala();
        mesajFormu();
        logoYedek();
        belirme();
        yapisalVeri();

        if (/X{3,}/.test(JSON.stringify(C.yetkililer) + C.whatsapp)) {
            console.warn("SATRON: config.js içindeki telefon / WhatsApp numaralarını gerçek numaralarla değiştirin.");
        }
    });
})();
