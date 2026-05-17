# 🕌 Nûr Namaz Vakti

Modern, şık ve kullanıcı dostu arayüze sahip, responsive (mobil uyumlu) bir **Namaz Vakitleri ve İslami Yardımcı Araçlar** uygulamasıdır. Tarayıcı üzerinden doğrudan kullanılabilir, yerel bilgisayarda çalıştırılabilir veya mobil uygulama (Android) olarak paketlenebilir.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

---

## ✨ Özellikler

*   **📍 Otomatik ve Manuel Konum:** GPS ile anlık konum veya ülke/şehir/ilçe seçimi ile namaz vakitlerini getirme.
*   **⏰ Geri Sayım & Canlı Sayaç:** Sıradaki namaz vaktine kalan süreyi saniye saniye gösteren dinamik halka sayaç.
*   **🔊 Ezan Vakti Bildirimleri:** Ezan vakti geldiğinde sesli ezan okuma ve tarayıcı bildirimi.
*   **🎨 Premium Arayüz:** Modern cam efekti (glassmorphic), canlı gradyan arka planlar ve yumuşak geçiş efektleri.
*   **🌙 Koyu ve Açık Tema:** Göz yormayan gece modu ve klasik gündüz modu seçenekleri.
*   **🕋 Kıble Pusulası:** Mobil cihazlarda hassas yön bulma aracı.
*   **📿 Zikirmatik:** Dahili sesli ve titreşimli dijital zikir sayacı.
*   **📚 İslami Bilgiler Kitaplığı:** Dualar, sureler, ayetler ve hadisler içeren geniş kütüphane.
*   **📅 Dini Günler Listesi:** Hicri takvim ve önemli dini günlerin takibi.
*   **📱 PWA / Mobil Desteği:** Telefona ana ekran kısayolu olarak ekleyebilme ve tam ekran uygulama deneyimi.

---

## 🚀 Kullanım ve Kurulum Yöntemleri

Uygulamayı kullanmak veya kurmak için 3 farklı yöntem mevcuttur:

### Yöntem 1: Web Üzerinden Doğrudan Kullanım (En Kolay)
Hiçbir kurulum yapmadan, tarayıcınızdan doğrudan erişebilirsiniz:
👉 **[Canlı Demo Adresi (GitHub Pages Linkinizi Buraya Ekleyin)]()**

---

### Yöntem 2: Bilgisayarınızda Yerel Olarak Çalıştırma

#### Seçenek A: Doğrudan Açma (Node.js Gerektirmez)
1. Bu projeyi indirin (ZIP veya Git ile klonlayarak).
2. Proje klasöründeki `index.html` dosyasına çift tıklayarak tarayıcınızda anında çalıştırabilirsiniz!

#### Seçenek B: Yerel Sunucu (Localhost) ile Çalıştırma (Tavsiye Edilen)
Tarayıcı bildirimlerinin ve bazı gelişmiş özelliklerin kararlı çalışması için yerel bir sunucuda çalıştırmak en iyisidir:
1. Bilgisayarınızda **Node.js** kurulu olduğundan emin olun.
2. Terminali (CMD / PowerShell / VS Code Terminal) açıp proje klasörüne gidin:
   ```powershell
   cd namazvaktapp
   ```
3. Yerel sunucuyu başlatın:
   ```powershell
   node server.js
   ```
4. Tarayıcınızda şu adresi açın: **`http://localhost:3000`**

---

### Yöntem 3: Telefonunuza Android Uygulaması Olarak Kurma
Uygulamayı telefonunuzda gerçek bir Android uygulaması (`.apk`) gibi çalıştırmak için Capacitor adımlarını kullanabilirsiniz. Detaylı kılavuza **[Play Store Rehberi](play_store_guide.md)** dosyasından ulaşabilirsiniz.

---

## 🛠️ Kullanılan Teknolojiler

*   **Arayüz (Frontend):** HTML5, Vanilla CSS3 (Custom Properties, Flexbox, Grid, Glassmorphism, Keyframes), Vanilla JavaScript (ES6+).
*   **API:** T.C. Diyanet İşleri Başkanlığı uyumlu Namaz Vakitleri API'si.
*   **Backend (Geliştirme / Test):** Node.js `http` ve `fs` modülleri ile hafif yerel sunucu.

---

## 📂 Proje Yapısı

```text
namazvaktapp/
├── index.html            # Ana sayfa yapısı ve tüm modüller
├── style.css             # Göz alıcı modern tasarım ve animasyonlar
├── app.js                # Vakit hesaplama, konum, pusula, zikirmatik ve uygulama mantığı
├── server.js             # Localhost geliştirme sunucusu
├── play_store_guide.md   # Android APK ve Play Store paketleme rehberi
└── README.md             # Proje genel tanıtımı (Şu an okuduğunuz dosya)
```

---

## 🤝 Katkıda Bulunma

1. Bu projeyi Fork edin.
2. Yeni bir özellik dalı (branch) oluşturun (`git checkout -b yeniozellik/HarikaOzellik`).
3. Değişikliklerinizi kaydedin (`git commit -m 'Yeni özellik: HarikaÖzellik eklendi'`).
4. Dalınızı (branch) gönderin (`git push origin yeniozellik/HarikaOzellik`).
5. Bir Pull Request oluşturun.

---

## 📄 Lisans

Bu proje **MIT Lisansı** altında lisanslanmıştır. Detaylar için lisans şartlarına göz atabilirsiniz.
