# 🕌 Nûr Namaz Vakti - Google Play Store Paketleme Rehberi

Bu rehber, geliştirdiğimiz responsive web uygulamasını (HTML/CSS/JS) **Capacitor** kullanarak yerel bir **Android (.apk / .aab)** uygulamasına dönüştürmeniz ve Google Play Store'da yayınlamanız için adım adım tüm süreci anlatmaktadır.

---

## 🛠️ 1. Adım: Ön Gereksinimler

Paketleme işlemine başlamadan önce bilgisayarınızda şu ücretsiz araçların kurulu olduğundan emin olun:
1. **Node.js:** (Zaten kurulu, projemizi bununla çalıştırıyoruz).
2. **Android Studio:** Android uygulamalarını derlemek ve çıktı almak için gereklidir. [Buraya tıklayarak ücretsiz indirin](https://developer.android.com/studio).
   * Kurulum sırasında **Android SDK** ve **Virtual Device (Emulator)** seçeneklerinin seçili olduğundan emin olun.

---

## 📦 2. Adım: Proje Yapısının Hazırlanması

Uygulamamızın tertemiz derlenmesi için web dosyalarımızı (`index.html`, `style.css`, `app.js`) projenin kök dizininde açacağımız `www` adlı bir klasörün içine toplayacağız. 

Bu sayede geliştirme dosyaları (örneğin `package.json`, `node_modules` vb.) telefona yüklenmeyecek ve uygulamanız sadece **4-5 MB** boyutunda, süper hafif bir uygulama olacaktır.

### Dosya Taşıma Düzeni:
* 📁 `namazvaktapp/`
  * 📁 `www/` (Burayı yeni oluşturacağız ve içine şunları atacağız:)
    * 📄 `index.html`
    * 📄 `style.css`
    * 📄 `app.js`

---

## 💻 3. Adım: Terminal Komutları (Capacitor Kurulumu)

Visual Studio Code veya bilgisayarınızın terminalinde (projenin ana dizininde - `namazvaktapp` klasöründe) sırasıyla aşağıdaki komutları çalıştırın:

### 1. package.json Dosyasını Oluşturun (Eğer yoksa)
```powershell
npm init -y
```

### 2. Capacitor Çekirdeğini Kurun
```powershell
npm install @capacitor/core @capacitor/cli
```

### 3. Capacitor Projesini Başlatın
Aşağıdaki komutu çalıştırdığınızda size uygulama adı ve paket kimliği sorulacaktır. Örnek değerleri girebilirsiniz:
```powershell
npx cap init "Nûr Namaz Vakti" "com.nurnamazvakti.app" --web-dir=www
```
* **App name:** `Nûr Namaz Vakti`
* **App Package ID:** `com.nurnamazvakti.app` (Bu kimlik Play Store'daki benzersiz adresiniz olacaktır).

### 4. Android Platform Kütüphanesini Yükleyin
```powershell
npm install @capacitor/android
```

### 5. Android Platformunu Projeye Ekleyin
```powershell
npx cap add android
```

---

## 🤖 4. Adım: Android Studio ile APK Derleme

Her şey hazır olduktan sonra projemizi Android Studio'da açıp ilk telefon kurulum dosyamızı (`.apk`) üreteceğiz.

### 1. Projeyi Android Studio'da Açın
```powershell
npx cap open android
```
*Bu komut Android Studio'yu otomatik olarak başlatacak ve Android projenizi yükleyecektir (İlk açılışta alttaki Gradle indirmelerinin tamamlanması için 1-2 dakika bekleyin).*

### 2. Telefonunuzda Test Etmek İçin APK Üretin
Android Studio açıldıktan sonra:
1. Üst menüden **Build** seçeneğine tıklayın.
2. Açılan menüden **Build Bundle(s) / APK(s) > Build APK(s)** seçeneğine tıklayın.
3. Sağ altta **"APK(s) generated successfully"** bildirimi gelecektir. **"locate"** butonuna tıklayarak ürettiğiniz `.apk` dosyasını bulabilirsiniz.
4. Bu dosyayı telefonunuza gönderip (WhatsApp, Drive veya kablo ile) doğrudan yükleyip kullanmaya başlayabilirsiniz!

---

## 🚀 5. Adım: Google Play Store'a Yükleme (Yayınlama)

Uygulamanızı tüm dünyaya sunmak ve Google Play Console'a yüklemek için şu adımları takip edin:

### 1. Google Play Console Hesabı Açın
* [Google Play Console](https://play.google.com/console) adresine gidin.
* Google geliştirici hesabı açın (Tek seferlik 25$ ödemesi bulunmaktadır).

### 2. Üretim Dosyasını (AAB) Oluşturun
Google Play Store artık `.apk` yerine daha güvenli ve optimize edilmiş olan `.aab` (Android App Bundle) formatını şart koşmaktadır.
1. Android Studio'da üst menüden **Generate Signed Bundle / APK...** seçeneğine tıklayın.
2. **Android App Bundle** seçeneğini seçip **Next** deyin.
3. Yeni bir **Key Store** (İmza Anahtarı) oluşturun (Bu anahtarı asla kaybetmeyin, güncellemeler için gerekecektir).
4. Derleme türünü **Release** seçip **Finish** deyin.
5. Oluşan `.aab` dosyasını Google Play Console'daki panelinize sürükleyip bırakarak uygulamanızı incelemeye gönderebilirsiniz!

---

> 💡 **İpucu:** Gelecekte HTML, CSS veya JS kodlarınızda bir değişiklik yaptığınızda uygulamayı güncellemek için terminalde sadece şu iki komutu çalıştırmanız yeterlidir:
> ```powershell
> npx cap copy
> npx cap sync
> ```
