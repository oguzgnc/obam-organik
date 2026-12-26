# OBAM ORGANİK

OBAM ORGANİK uygulaması; React, Vite ve TypeScript tabanlı bir frontend ile gelecekteki e-ticaret API'leri için minimal bir Express backend çalışma alanından oluşur.

## Gereksinimler

- Node.js 20 veya üzeri
- npm

## Kurulum

Proje kökünde bağımlılıkları yükleyin:

```powershell
npm install
```

Backend ortam dosyasını oluşturup gerekirse CORS adresini düzenleyin:

```powershell
Copy-Item backend\.env.example backend\.env
```

## Geliştirme

Her uygulamayı ayrı terminalde çalıştırın:

```powershell
npm run dev:frontend
npm run dev:backend
```

Vite geliştirme sunucusu `/api` isteklerini `http://localhost:4000` adresine yönlendirir. API sağlık kontrolü:

```text
http://localhost:4000/api/health
```

Beklenen yanıt:

```json
{
  "status": "ok",
  "service": "obam-organik-api"
}
```

## Kontroller

```powershell
npm run typecheck:frontend
npm run build:frontend
npm run lint:frontend
npm run build:backend
```

Frontend katalog servisi şimdilik `frontend/src/data/` içindeki örnek verileri kullanır. Backend sağlık rotası dışında katalog, sipariş, iletişim, kimlik doğrulama, veritabanı veya ödeme mantığı henüz içermez.
