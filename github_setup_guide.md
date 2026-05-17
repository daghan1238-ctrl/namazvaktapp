# 🚀 Nûr Namaz Vakti - GitHub'a Yükleme ve Yayınlama Rehberi

Bu kılavuz, geliştirdiğimiz responsive web uygulamasını GitHub'a nasıl yükleyeceğinizi, internette ücretsiz olarak nasıl canlı yayınlayacağınızı (**GitHub Pages**) ve kullanıcıların bu uygulamayı bilgisayarlarına veya telefonlarına nasıl kuracaklarını adım adım açıklamaktadır.

---

## 🛠️ 1. Adım: GitHub Deposu (Repository) Oluşturma

Eğer henüz bir GitHub hesabınız yoksa, [GitHub](https://github.com/) adresinden ücretsiz bir hesap oluşturun. Ardından:

1. GitHub anasayfanızda sağ üst köşedeki **`+`** simgesine tıklayın ve **`New repository`** (Yeni Depo) seçeneğini seçin.
2. Açılan sayfada bilgileri şu şekilde doldurun:
   * **Repository name:** `namazvaktapp`
   * **Description (İsteğe bağlı):** `Modern ve Mobil Uyumlu Ezan & Namaz Vakitleri Uygulaması`
   * **Public / Private:** **Public** seçeneğini işaretleyin (GitHub Pages ile yayınlayabilmek için açık olması gerekir).
3. **ÖNEMLİ:** Alt kısımdaki **"Add a README file"**, **"Add .gitignore"** ve **"Choose a license"** seçeneklerinin hiçbirini **İŞARETLEMEYİN** (Çünkü bu dosyalar bilgisayarınızda zaten hazır, çakışma olmaması için burayı boş bırakıyoruz).
4. En alttaki yeşil **`Create repository`** butonuna tıklayın.

---

## 📦 2. Adım: Dosyaları GitHub'a Yükleme

Dosyalarınızı yüklemek için bilgisayarınızda Git yüklü olup olmamasına göre iki yoldan birini seçebilirsiniz:

### 🌟 Seçenek A: Web Arayüzü ile Yükleme (En Kolay ve Git Kurulumu Gerektirmez)
Bilgisayarınızda Git programı kurulu değilse veya terminal komutlarıyla uğraşmak istemiyorsanız:

1. Depoyu oluşturduktan sonra açılan sayfada, orta kısımdaki açıklama metninde yer alan **`uploading an existing file`** (mevcut bir dosyayı yükleyin) yazan mavi bağlantıya tıklayın.
2. Bilgisayarınızdaki `namazvaktapp` klasörünü açın.
3. Klasörün **içindeki** şu dosyaların tamamını seçin:
   * `index.html`
   * `style.css`
   * `app.js`
   * `server.js`
   * `play_store_guide.md`
   * `README.md`
   * `github_setup_guide.md`
4. Seçtiğiniz bu dosyaları tarayıcıdaki kutunun içine sürükleyip bırakın. Dosyaların yüklenmesini bekleyin.
5. Sayfanın altındaki **"Commit changes"** butonuna tıklayın. 

Tebrikler! Dosyalarınız başarıyla GitHub'a yüklendi.

---

### 💻 Seçenek B: Git CLI (Komut Satırı) ile Yükleme (Profesyonel Yöntem)
Eğer bilgisayarınızda Git kuruluysa veya kurmak isterseniz ([Git İndir](https://git-scm.com/)):

1. Visual Studio Code terminalini veya PowerShell'i açıp proje klasörünüze gidin:
   ```powershell
   cd "c:\Users\dagha\Desktop\namazvaktapp"
   ```
2. Sırasıyla şu komutları çalıştırarak projenizi Git deposuna dönüştürün ve GitHub'a yükleyin:
   ```powershell
   # Git deposunu başlat
   git init

   # Tüm dosyaları takibe al
   git add .

   # İlk kaydı (commit) oluştur
   git commit -m "İlk Sürüm: Nûr Namaz Vakti Uygulaması Hazır"

   # Ana dalı main olarak ayarla
   git branch -M main

   # GitHub deposunu yerel projenize bağlayın (KULLANICI_ADINIZ kısmını kendi GitHub kullanıcı adınızla değiştirin)
   git remote add origin https://github.com/KULLANICI_ADINIZ/namazvaktapp.git

   # Dosyaları GitHub'a gönder
   git push -u origin main
   ```

---

## 🌐 3. Adım: Uygulamayı Web'de Canlı Yayınlama (GitHub Pages)

GitHub Pages, statik web sitelerinizi (HTML, CSS, JS) tüm dünyaya tamamen ücretsiz olarak yayınlamanızı sağlar. Kullanıcılar uygulamanıza bir web sitesi gibi tek tıkla ulaşabilir!

1. GitHub'da oluşturduğunuz `namazvaktapp` deposunun sayfasına gidin.
2. Üst menü barındaki en sağda yer alan ⚙️ **`Settings`** (Ayarlar) sekmesine tıklayın.
3. Sol taraftaki menüden **`Pages`** (Sayfalar) seçeneğine tıklayın.
4. **"Build and deployment"** bölümü altındaki **`Branch`** ayarını bulun:
   * `None` yazan açılır menüye tıklayıp **`main`** (veya `master`) dalını seçin.
   * Yanındaki klasör seçimini `/ (root)` olarak bırakın.
   * Sağdaki **`Save`** (Kaydet) butonuna tıklayın.
5. Sayfanın üst kısmında yeşil bir ilerleme çubuğu görünecektir. Yaklaşık 1 dakika bekleyip sayfayı yenilediğinizde en üstte canlı sitenizin adresi yayınlanacaktır:
   > 🌐 **"Your site is live at https://kullaniciadiniz.github.io/namazvaktapp/"**
6. Bu adrese tıklayarak uygulamanızın internette canlı olarak çalıştığını görebilirsiniz!
7. **İpucu:** Bu adresi kopyalayıp `README.md` dosyanızdaki canlı demo bölümüne ekleyebilirsiniz!

---

## 👥 4. Adım: Kullanıcılar Uygulamayı Nasıl Kuracak ve Kullanacak?

Uygulamanız GitHub'da yayınlandıktan sonra, kullanıcılarınıza sunabileceğiniz kurulum seçenekleri şunlardır:

### 1. Seçenek: Web Sitesi Olarak Kullanım (Kurulumsuz - En Popüler)
* Kullanıcılara GitHub Pages tarafından size verilen canlı site adresini (`https://kullaniciadiniz.github.io/namazvaktapp/`) gönderirsiniz.
* Kullanıcılar bu linke tıklayarak bilgisayardan, tabletten veya telefondan uygulamayı anında kullanmaya başlarlar.
* **Telefon Kısayolu (PWA):** Android ve iOS cihazlarda, tarayıcı menüsünden **"Ana Ekrana Ekle"** seçeneğine tıklayarak uygulamayı telefonlarına bir uygulama ikonu şeklinde kurabilirler!

### 2. Seçenek: Bilgisayara İndirip Çevrimdışı Çalıştırma
* Kullanıcılar sizin GitHub deponuzun sağ üstündeki yeşil **`Code`** butonuna tıklar ve **`Download ZIP`** seçeneğini seçer.
* İndirdikleri ZIP dosyasını bilgisayarlarında açarlar.
* Klasörün içindeki `index.html` dosyasına çift tıklayarak internet olmasa bile uygulamayı yerel olarak çalıştırıp kullanabilirler!

### 3. Seçenek: Android Telefona Doğrudan APK Olarak Kurma
* Kendi bilgisayarınızda `play_store_guide.md` dosyasındaki adımları takip ederek uygulamanın `.apk` (kurulum dosyasını) derleyin.
* GitHub deponuzun sağ tarafında bulunan **`Releases`** (Sürümler) bölümüne gidin.
* **`Create a new release`** (Yeni sürüm oluştur) butonuna tıklayarak derlediğiniz `.apk` dosyasini buraya yükleyin.
* Artık kullanıcılarınız doğrudan GitHub sayfanızdan `.apk` dosyasını telefonlarına indirip çift tıklayarak gerçek bir mobil uygulama gibi kurabilirler!
