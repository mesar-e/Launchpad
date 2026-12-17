# Launchpad

[English](README.md) | **Türkçe**

**Musa Serkan Ergül** kişisel portfolyo sitesi — Vercel üzerinde yayınlanan, minimalist ve akıcı animasyon odaklı frontend uygulaması.
Canlı Link: https://launchpad-one-kappa.vercel.app

## Genel Bakış

- **1. Aşama — Karşılama:** Forest Charcoal (`#0F1412`) zemin üzerinde sade, ortalanmış tipografik giriş.
- **2. Aşama — Kaydırma Geçişi:** Aşağı kaydırıldığında isim üst menünün ortasına yerleşir, zümrüt (`#10B981`) imleç takipli arka plan ışığı devreye girer ve altta yan yana 4 kategori sekmesi açılır.
- **3. Aşama — Dinamik Bölüm Açılışı:** Herhangi bir kategori seçildiğinde ilgili bölüm, kendisine özel tembel yüklenen (lazy-loaded) [React Bits](https://reactbits.dev/) arka planıyla aşağıda açılır, URL güncellenir (`/websites`, `/apps`, `/about`, `/cv`) ve sayfa akıcı şekilde o bölüme kayar:
  - `01 / Web Siteleri` — `DotGrid` (`gsap` + 2D Canvas)
  - `02 / Uygulamalar` — `LetterGlitch` (2D Canvas)
  - `03 / Hakkımda` — `Antigravity` (`ogl` WebGL)
  - `04 / Özgeçmiş` — `Lightfall` (`ogl` WebGL) ve İngilizce / Türkçe PDF indirme kartları
- **Çift Dil (`EN / TR`):** Üst menüden tüm arayüz ve içerikleri anında Türkçe ve İngilizce arasında değiştirme desteği.

## Teknoloji Yığını

- **Temel:** React 19, TypeScript, Vite 6
- **Stil:** Tailwind CSS v4
- **Animasyon & Grafik:** `motion`, `gsap`, `ogl`
- **Yönlendirme & İkonlar:** `react-router-dom` v7, `lucide-react`
- **Yayınlama:** Vercel (`vercel.json` SPA yönlendirmesi ile statik dağıtım)
