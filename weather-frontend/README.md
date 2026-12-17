# Hava durumu istemcisi

React, TypeScript ve Vite ile geliştirilen bu arayüz [hava durumu API'sine](../README.md) bağlanır. Önce API'yi 5036 portunda başlat.

## Kurulum

Node.js 22.12 veya üzerini kullan. [Vite yapılandırması](vite.config.ts) bu klasördeki `localhost-key.pem` ve `localhost-cert.pem` dosyalarını okur. Depodaki anahtarı kullanma. Kendi bilgisayarında yalnızca geliştirme için yeni bir localhost anahtarı ve sertifikası oluştur. Yerel dosyaları Git'e ekleme.

```sh
cd weather-frontend
npm ci
npm run dev
```

[İstemciyi aç](https://localhost:5173). Tarayıcıda sertifika hatası varsa yerel sertifikayı ve alan adını kontrol et. `npm run build` TypeScript kontrolünden sonra dağıtım dosyalarını üretir.
