# Hava durumu istemcisi

React, TypeScript ve Vite ile geliştirilen bu arayüz [hava durumu API'sine](../README.md) bağlanır. Önce API'yi 5036 portunda başlat.

## Kurulum

Node.js 22.12 veya üzerini kullan. [Vite yapılandırması](vite.config.ts) yerel HTTPS için `.certs/key.pem` ve `.certs/cert.pem` dosyalarını okur. Kendi localhost sertifikanı ve anahtarını kullan. Dosyalar yoksa Vite HTTP ile başlar.

```sh
cd weather-frontend
npm ci
npm run dev
```

Vite tarafından gösterilen adresi aç. Tarayıcıda sertifika hatası varsa yerel sertifikayı ve alan adını kontrol et. `npm run build` TypeScript kontrolünden sonra dağıtım dosyalarını üretir.
