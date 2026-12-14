# STEP Görüntüleyici – Android uygulaması

STEP / IGES / BREP / ZIP dosyalarını telefonda internetsiz açan 3D görüntüleyici.
Montaj ağacı, kesit, şeffaflık, patlatma ve çap ölçümü içerir.

## APK'yı almanın en kolay yolu: GitHub (bilgisayar şart değil, ücretsiz)

1. github.com'da ücretsiz bir hesap açın ve **New repository** ile boş bir depo oluşturun
   (örnek ad: `step-goruntuleyici`, Private seçebilirsiniz).
2. Depo sayfasında **uploading an existing file** bağlantısına tıklayın.
3. Bu ZIP'i bilgisayarınızda açın ve **StepGoruntuleyici klasörünün içindeki her şeyi**
   (`.github` klasörü dahil) sayfaya sürükleyip bırakın, **Commit changes** deyin.
   - `.github` klasörü gizli görünüyorsa: Windows'ta Görünüm › Gizli öğeler,
     Mac'te Finder'da Cmd + Shift + . ile gösterin.
4. Depoda **Actions** sekmesine gidin. "APK olustur" çalışmaya başlar (yaklaşık 3–5 dk).
   Başlamadıysa "APK olustur" › **Run workflow**.
5. Yeşil tik çıkınca çalışmaya tıklayın, en altta **Artifacts** bölümündeki
   **StepGoruntuleyici-apk** dosyasını indirin. İçinden `app-debug.apk` çıkar.

## Android Studio ile (bilgisayarda)

1. Android Studio'da **File › Open** ile `StepGoruntuleyici` klasörünü açın.
2. Gradle senkronizasyonu bitince **Build › Build App Bundle(s) / APK(s) › Build APK(s)**.
3. APK: `app/build/outputs/apk/debug/app-debug.apk`

## Telefona kurulum

1. APK'yı telefona aktarın (Drive, kablo, WhatsApp'ta kendinize gönderme vb.).
2. Dosyaya dokunun. "Bilinmeyen uygulamalar" uyarısı çıkarsa açtığınız uygulamaya
   (Dosyalar, Chrome…) **bu kaynaktan izin ver** deyin.
3. Play Protect uyarısında **Yine de yükle**'yi seçin (uygulama Play Store'da olmadığı için çıkar).

## Kullanım

- Uygulama içinden **Aç** ile dosya seçin, ya da dosya yöneticisinde bir STEP / ZIP dosyasına
  basılı tutup **Birlikte aç › STEP Görüntüleyici** deyin. Paylaş menüsünden de gönderebilirsiniz.
- Geri tuşu önce açık paneli kapatır.

## Notlar

- Bu bir **debug imzalı** APK'dır; kişisel kullanım ve şirket içi dağıtım için uygundur.
  Play Store'a yüklemek için Android Studio'da kendi anahtarınızla **release** imzalı derleme yapın.
- Paket adı: `com.ornek.stepviewer` (değiştirmek için `app/build.gradle.kts` içindeki
  `applicationId`).
- Çok büyük montajlar (yüzlerce MB) telefonun belleğine sığmayabilir; Özellikler panelinden
  kaliteyi **Kaba** yapmak yardımcı olur.
- Kullanılan açık kaynak bileşenler: OpenCascade (occt-import-js, LGPL), three.js (MIT),
  JSZip (MIT), Tabler Icons (MIT), Hanken Grotesk (OFL). Lisans metinleri `assets` klasöründe.
