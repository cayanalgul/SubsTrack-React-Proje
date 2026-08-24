# SubsTrack

SubsTrack, kullanıcıların dijital aboneliklerini tek bir yerden takip edebilmesini sağlayan React tabanlı bir abonelik takip uygulamasıdır.

Uygulama üzerinden kullanıcılar abonelik paketlerini ekleyebilir, mevcut aboneliklerini görüntüleyebilir, düzenleyebilir ve silebilir. Aylık abonelik harcamaları grafik üzerinden takip edilebilir.

## Özellikler

- Kullanıcı kayıt ve giriş sistemi
- Giriş gerektiren sayfalar için korumalı route yapısı
- Abonelik ekleme
- Abonelik düzenleme
- Abonelik silme
- Aktif abonelikleri listeleme
- Aylık abonelik harcamalarını grafik üzerinde görüntüleme
- 3, 6, 9 ve 12 aylık grafik görüntüleme seçenekleri
- Light / Dark Mode desteği
- Kullanıcı ve abonelik verilerinin `localStorage` üzerinde saklanması
- Logo.dev API ile servis logolarının gösterilmesi
- Responsive tasarım

## Kullanılan Teknolojiler

- React
- Vite
- JavaScript
- CSS
- Tailwind CSS
- React Router
- Recharts
- Logo.dev API
- LocalStorage

Tailwind CSS ağırlıklı olarak grid, flex ve responsive yerleşimlerde; klasik CSS ise genel tasarım, component stilleri, renk sistemi ve Light/Dark Mode yapısında kullanılmıştır.

## Proje Yapısı

```text
src/
├── assets/
│   └── images/
├── components/
│   ├── dashboard/
│   │   ├── Chart.jsx
│   │   ├── DeleteConfirming.jsx
│   │   ├── EditSubscription.jsx
│   │   ├── SubscriptionAdd.jsx
│   │   └── SubscriptionList.jsx
│   ├── LoginForm.jsx
│   ├── Navbar.jsx
│   ├── ProtectedRoute.jsx
│   └── RegisterForm.jsx
├── data/
│   └── subscriptions.json
├── pages/
│   ├── Dashboard.jsx
│   └── Home.jsx
├── styles/
│   ├── components.css
│   ├── dashboard.css
│   ├── global.css
│   └── home.css
└── ...
```

## Kurulum

Projeyi bilgisayarınıza indirdikten sonra proje klasöründe terminal açın.

### 1. Bağımlılıkları yükleyin

```bash
npm install
```

### 2. Environment dosyasını oluşturun

Projenin ana dizininde `.env` dosyası oluşturun. Logo.dev üzerinden KEY alabilirsiniz kendiminkinide proje için paylaştım aşağıda.

```env
VITE_LOGO_DEV_KEY=YOUR_LOGO_DEV_PUBLISHABLE_KEY
```
Projede kullanılan KEY bunu kullanınız
```
VITE_LOGO_DEV_KEY=pk_RXP9x7gfTNSxz9EWp2thVA
```
Logo.dev üzerinden aldığınız publishable key değerini buraya ekleyin.

> `.env` dosyasında değişiklik yaptıktan sonra geliştirme sunucusunu yeniden başlatmanız gerekir.

### 3. Projeyi çalıştırın

```bash
npm run dev
```

Terminalde verilen yerel adresi tarayıcıda açın.

Genellikle:

```text
http://localhost:5173
```

## Kullanım

1. Ana sayfadaki **Kayıt Ol** butonundan kullanıcı hesabı oluşturun.
2. Kayıt işleminden sonra Dashboard sayfasına yönlendirilirsiniz.
3. **Abonelik Paketleri** bölümünden istediğiniz servisin paketini seçip ekleyin.
4. Eklediğiniz abonelikler **Güncel Abonelikler** bölümünde görüntülenir.
5. Abonelikleri düzenleyebilir veya silebilirsiniz.
6. Aylık toplam abonelik harcamalarınızı grafik üzerinden takip edebilirsiniz.
7. Navbar üzerindeki tema butonuyla Light ve Dark Mode arasında geçiş yapabilirsiniz.

## Veri Saklama

Bu proje backend kullanmamaktadır.

Kullanıcı bilgileri ve abonelik verileri tarayıcının `localStorage` alanında saklanır. Bu nedenle tarayıcı verileri temizlendiğinde uygulamada kayıtlı kullanıcı ve abonelik bilgileri de silinebilir.

## Abonelik Verileri

Servis ve paket bilgileri:

```text
src/data/subscriptions.json
```

dosyasında tutulur.

Her servis genel olarak aşağıdaki yapıyı kullanır:

```json
{
  "id": "spotify",
  "name": "Spotify",
  "domain": "spotify.com",
  "plans": [
    {
      "id": "spotify-individual",
      "name": "Bireysel",
      "price": 99,
      "currency": "TRY",
      "period": "month"
    }
  ]
}
```

`domain` alanı Logo.dev üzerinden ilgili servisin logosunu göstermek için kullanılır.

## Not

Abonelik fiyatları zaman içerisinde değişebilir. `subscriptions.json` dosyasındaki fiyatların gerektiğinde güncellenmesi gerekir.
