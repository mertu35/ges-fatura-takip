# GES Fatura Takip — Kurulum Kılavuzu

## 1. Firebase Projesi Oluşturma

### 1.1 Firebase Console'a Gidin
- https://console.firebase.google.com adresine gidin
- "Proje oluştur" butonuna tıklayın, projeye bir isim verin (ör. `ges-fatura-takip`)

### 1.2 Authentication Ayarları
1. Sol menüden **Authentication** > **Sign-in method** seçin
2. **Email/Password** sağlayıcısını etkinleştirin

### 1.3 Firestore Database Oluşturma
1. Sol menüden **Firestore Database** > **Veritabanı oluştur** seçin
2. **Üretim modunda başlat** seçin
3. Konum olarak `europe-west1` (Belçika) veya `europe-west3` (Frankfurt) seçin

### 1.4 Firestore Güvenlik Kuralları
1. Firestore > **Kurallar** sekmesine gidin
2. `firestore.rules` dosyasının içeriğini buraya yapıştırın
3. **Yayınla** butonuna tıklayın

### 1.5 Firebase Config Bilgilerini Alma
1. Sol üstteki dişli simgesine tıklayın > **Proje ayarları**
2. "Uygulamalarınız" bölümünden **Web uygulaması ekle** (`</>` simgesi)
3. Uygulamaya isim verin ve kaydedin
4. Görünen `firebaseConfig` objesini kopyalayın

---

## 2. Uygulamayı Yapılandırma

`firebase-config.js` dosyasını açın ve Firebase'den kopyaladığınız değerleri girin:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",          // buraya gerçek key gelecek
  authDomain: "proje.firebaseapp.com",
  projectId: "proje-id",
  storageBucket: "proje.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123...:web:abc..."
};
```

---

## 3. İlk Kullanıcıları Oluşturma

### 3.1 Firebase Authentication'da Kullanıcı Ekleyin
1. Firebase Console > **Authentication** > **Kullanıcılar** > **Kullanıcı ekle**
2. E-posta ve şifre girin, kaydedin
3. Oluşan kullanıcının **UID**'sini kopyalayın (örn. `abc123xyz`)

### 3.2 Firestore'da Kullanıcı Profili Oluşturun
1. Firebase Console > **Firestore Database**
2. **Koleksiyon başlat** > koleksiyon adı: `users`
3. Belge ID olarak kopyaladığınız **UID**'yi girin
4. Şu alanları ekleyin:
   - `ad` (string): "Ahmet Yılmaz"
   - `email` (string): "ahmet@sirket.com"
   - `rol` (string): "muhendis" veya "muhasebeci" veya "mudur"
   - `santralId` (string): sadece muhasebeci için santral ID (diğerleri için boş bırakın)

> **İpucu:** İlk mühendis kullanıcısını elle oluşturduktan sonra, diğer kullanıcıları doğrudan **Mühendis Paneli > Kullanıcılar** bölümünden ekleyebilirsiniz.

---

## 4. GitHub Pages ile Yayınlama

### 4.1 GitHub Repository Oluşturun
1. https://github.com adresinde yeni bir repository oluşturun (ör. `ges-fatura-takip`)
2. **Public** yapın (GitHub Pages için)

### 4.2 Dosyaları Yükleyin
Tüm dosyaları repository'ye yükleyin:
```
index.html
muhendis.html
muhasebeci.html
mudur.html
firebase-config.js   ← Firebase bilgilerinizi doldurduğunuzdan emin olun
style.css
```

> **Önemli:** `firebase-config.js` içindeki API key GitHub'da görünür olacak.
> Firebase Console > **Uygulama kısıtlamaları** bölümünden GitHub Pages domain'inizi (`https://kullanici.github.io`) izin listesine ekleyerek yetkisiz kullanımı engelleyebilirsiniz.

### 4.3 GitHub Pages'i Etkinleştirin
1. Repository > **Settings** > **Pages**
2. **Branch:** `main`, klasör: `/ (root)` seçin
3. **Save** butonuna tıklayın
4. Birkaç dakika içinde `https://kullaniciadiniz.github.io/ges-fatura-takip` adresinde yayında olur

---

## 5. Firestore Koleksiyon Yapısı

```
users/{uid}
  - ad:         string   (Ad Soyad)
  - email:      string
  - rol:        string   ("muhendis" | "muhasebeci" | "mudur")
  - santralId:  string   (sadece muhasebeci için, hangi santralı göreceği)

santraller/{santralId}
  - ad:              string
  - aboneler:        array   (abone numaraları listesi)
  - aktif:           boolean
  - aciklama:        string
  - olusturmaTarihi: timestamp

aylikVeriler/{veriId}
  - santralId:             string   (santraller koleksiyonuna referans)
  - donem:                 string   ("2026-03" formatında)
  - uretim:                number   (kWh)
  - toplamTuketim:         number   (kWh)
  - mahsupEdilenTuketim:   number   (kWh)
  - ihtiyacFazlasiUretim:  number   (kWh)
  - alinacakUcret:         number   (₺)
  - notlar:                string
  - girenKullanici:        string   (uid)
  - girenAd:               string
  - girisTarihi:           timestamp
  - guncellenmeTarihi:     timestamp
```

---

## 6. Rol Yetkileri Özeti

| Özellik                        | Mühendis | Muhasebeci | Müdür |
|--------------------------------|:--------:|:----------:|:-----:|
| Santral ekle/düzenle/sil       | ✅        | ❌          | ❌     |
| Aylık veri gir/düzenle/sil     | ✅        | ❌          | ❌     |
| Kullanıcı yönetimi             | ✅        | ❌          | ❌     |
| Kendi santralinin verilerini gör | ✅       | ✅ (sınırlı)| ✅     |
| Tüm santrallerin özetini gör   | ✅        | ❌          | ✅     |
| Dönem karşılaştırma            | ✅        | ❌          | ✅     |

> Muhasebeci yalnızca kendisine atanan santralın **üretim dönemi, ihtiyaç fazlası üretim ve alınacak ücret** bilgilerini görebilir.

---

## 7. Sık Sorulan Sorular

**S: Muhasebeciye santral nasıl atanır?**
Mühendis Paneli > Kullanıcılar > İlgili kullanıcıyı düzenle > Atanan Santral alanından seçin.

**S: Firebase API key'i gizli tutmam gerekiyor mu?**
Firebase Web API key'leri doğal olarak frontend'de görünür. Güvenliği sağlamak için Firebase Console'dan alan adı kısıtlaması ekleyin ve Firestore kurallarınızı eksiksiz uygulayın.

**S: Ağda birden fazla kişi aynı anda kullanabilir mi?**
Evet, Firebase Firestore gerçek zamanlı senkronizasyon destekler. Birden fazla kullanıcı aynı anda farklı veriler girebilir.

**S: Veri yedekleme nasıl yapılır?**
Firebase Console > Firestore > **Dışa Aktar** seçeneğiyle tüm veriyi dışa aktarabilirsiniz.
