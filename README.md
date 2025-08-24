# SwiftTalk Backend

SwiftTalk Backend, TypeScript ve Express kullanılarak geliştirilmiş bir sohbet uygulaması backend servisidir.  
Kullanıcı kimlik doğrulama, mesajlaşma ve konuşma yönetimi için API uç noktaları sağlar.

---

## 🚀 Özellikler
- Kullanıcı kayıt ve giriş (JWT tabanlı doğrulama)
- Gerçek zamanlı mesajlaşma (Socket.io)
- Konuşma ve mesaj yönetimi
- TypeScript desteği
- Modüler proje yapısı

---

## 📂 Proje Yapısı

```
src/
├── controllers/       # İş mantığını yöneten controller dosyaları
├── middlewares/       # Middleware fonksiyonları
├── models/            # Mongoose modelleri
├── routes/            # API route tanımlamaları
├── services/          # Servis katmanı
├── utils/             # Yardımcı fonksiyonlar
└── index.ts           # Uygulamanın başlangıç noktası
```

---

## 🔧 Kurulum

Projeyi klonladıktan sonra bağımlılıkları yükleyin:

```bash
git clone https://github.com/kullaniciadi/swifttalk-backend.git
cd swifttalk-backend
npm install
```

`.env` dosyası oluşturun ve gerekli ortam değişkenlerini girin:

```
PORT=
MONGO_URI=
JWT_SECRET=
```

---

## ▶️ Çalıştırma

Geliştirme modunda çalıştırmak için:

```bash
npm run dev
```

Üretim modunda çalıştırmak için:

```bash
npm run build
npm start
```

---

## 📌 API Endpointleri

### Auth
- `POST /auth/register` → Kullanıcı kaydı
- `POST /auth/login` → Kullanıcı girişi

### Messages
- `GET /messages/:conversationId` → Mesajları listele
- `POST /messages` → Yeni mesaj gönder

### Conversations
- `GET /conversations` → Kullanıcının konuşmalarını getir
- `POST /conversations` → Yeni konuşma başlat

---

📌 **Not:** Bu dokümantasyon henüz tamamlanmamıştır. Geliştirme süreci devam etmektedir.
