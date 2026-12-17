# Hava durumu • ASP.NET Core ve React

İl ve ilçe bilgisiyle hava tahmini arayan bir uygulama. [React istemcisi](weather-frontend/src/hooks/useLatestWeather.tsx) konumu API'ye gönderir. [.NET 9 API](weather-api/Controllers/AutomationController.cs) Selenium ile Chrome üzerinden tahmin verilerini okur.

## 1. API'yi başlat

.NET 9 SDK, Chrome ve uyumlu bir ChromeDriver gerekir. Depo kökünden çalıştır.

```sh
dotnet restore weather-api/weather-api.csproj
dotnet run --project weather-api/weather-api.csproj --urls http://localhost:5036
```

Development ortamında API kök adresi Swagger ekranını açar. Önce `POST /api/Automation/weather` isteğini şu gövdeyle dene.

```json
{
  "city": "Ankara",
  "state": "Çankaya"
}
```

## 2. İstemciyi başlat

İkinci terminalde [istemci kurulumunu](weather-frontend/README.md) uygula. API'nin CORS ayarları `localhost:5173` adresine izin verir. API portunu değiştirirsen istemcideki istek adresini de güncelle.

## Sorun giderme

- İstek API'ye ulaşmıyorsa tarayıcı konsolunda HTTPS yönlendirmesini, sertifikayı ve portları kontrol et.
- API yanıt veriyor ama veri dönmüyorsa Chrome sürümü ile Selenium seçicilerini incele.
- Tarayıcı konum iznini yalnızca otomatik konum tespiti için kullan. [Konum kancası](weather-frontend/src/hooks/useGeolocation.tsx) Nominatim servisine istek gönderir.
