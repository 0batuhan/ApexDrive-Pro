# 🚀 ApexDrive Pro - Proje Yönetim Portalı

**ApexDrive Pro Proje Yönetim Portalı**, yeni nesil Thunderbolt 4 Hub & NVMe SSD ürün geliştirme projesinin (ApexDrive Pro) tüm kapsam, zaman planı (WBS/Gantt), bütçe, kaynak, risk ve kalite güvence aşamalarını uçtan uca izlemek, simüle etmek ve yönetmek için tasarlanmış premium, etkileşimli ve tamamen istemci tarafında (Client-Side) çalışan bir Tek Sayfa Uygulamadır (SPA).

---

## 📋 Proje Özeti ve Kapsamı

Bu portal, **ApexDrive Pro: Yeni Nesil Aktif Soğutmalı Hibrit Depolama & Hub Çözümü** projesinin 60 günlük yaşam döngüsünü yönetir. Proje, donanım tasarımı ve termal mühendislik gibi şelale (Waterfall) disiplinlerinin yanı sıra firmware ve yazılım entegrasyonu gibi çevik (Agile) süreçleri barındıran hibrit bir yönetim yapısına sahiptir.

*   **Toplam Proje Süresi:** 60 Gün (G16 - G60 zaman aralığı ölçeğinde)
*   **Proje Başlangıcı / Bitişi:** Gün 16 - Gün 60
*   **Proje Bütçesi:** ₺850.000 (Düzenlenebilir / Değiştirilebilir)
*   **Harcanan Bütçe:** ₺380.000
*   **Genel Proje İlerlemesi:** %42 (İlk durum varsayılanı)

---

## 🛠️ Teknolojik Altyapı

Portal, modern web standartlarına ve performans kurallarına uygun olarak geliştirilmiştir:

*   **Arayüz Yapısı (Core):** Semantik HTML5 ve optimize edilmiş DOM yönetimi.
*   **Tasarım Sistemi & CSS:** Premium Vanilla CSS değişkenleri + dinamik yerleşimler için Tailwind CSS (Play CDN). Karanlık ve aydınlık mod tam uyumluluğu.
*   **İş Mantığı (Logic):** Vanilla JavaScript (ES6+) ile durum yönetimi (State Management) ve localStorage veri kalıcılığı.
*   **Grafikler & İstatistikler:** Karşılaştırmalı bütçe ve aşama grafiklerinin render edilmesi için **Chart.js**.
*   **Zaman Çizelgesi & Gantt:** Matematiksel CPM (Kritik Yol Metodu) hesaplamalarını ve SVG tabanlı dinamik çizimleri gerçekleştiren özel Gantt motoru.
*   **İkon Seti & Tipografi:** FontAwesome 6.4.0 vektörel ikon kütüphanesi ve Google Fonts Outfit yazı tipi.

---

## 💎 Temel Modüller ve Yetenekler

### 1. Durum Gösterge Paneli (Dashboard & KPIs)
*   **Genel Proje İlerlemesi:** WBS görev ağırlıklarına (sürelerine) göre otomatik olarak hesaplanan, dairesel ve yatay göstergelere sahip premium ilerleme barı.
*   **KPI Kartları:** Proje Faz Sayısı (4 Faz), Toplam Görev Sayısı (22 Görev), Tamamlanan/Aktif Görev Dağılımı ve Dinamik Toplam Bütçe kartları.
*   **Dinamik Bütçe Düzenleme:** Toplam Proje Bütçesi kartı yanındaki düzenleme butonu sayesinde bütçe miktarı kullanıcı tarafından dinamik olarak değiştirilebilir. Değişiklik anında tüm sayfalardaki göstergelere yansıtılır ve tarayıcı hafızasına (`localStorage`) kaydedilir.
*   **İlerleme Grafikleri:**
    *   *Grafik 1: Proje Fazları Süre ve Durumu:* Fazların sürelerini ve tamamlanma durumlarını gösteren renk kodlu çubuk grafik.
    *   *Grafik 2: Ekip Efor ve Maliyet Dağılımı:* Ekip üyelerinin atandığı görev sayılarını ve harcadıkları efor gün sayılarını gösteren karşılaştırmalı grafik.

### 2. Gelişmiş Gantt Şeması (Zaman Tüneli)
*   **G16-G60 Zaman Ölçeği:** Proje zaman çizelgesi, projenin gerçek takvimine uygun olarak G16 gününden başlayarak G60 gününe kadar 45 günlük bir süreyi ölçekler.
*   **Sorumlu Bilgisi (In-line Assignees):** Sol WBS listesindeki tüm görev isimleri `Görev Adı (Sorumlu Kişi)` formatında render edilir.
*   **Gantt Bölünmüş Panel Scroll Senkronizasyonu:** Sol taraftaki WBS görev listesi ile sağ taraftaki SVG Gantt zaman tüneli dikey eksende 1:1 senkronize şekilde kayar.
*   **Kritik Yol Analizi (CPM):** Projenin en uzun yolu (kritik yol) üzerinde bulunan görevler kırmızı renkli çubuklar ile gösterilir.
*   **Gantt Görsel Bileşenleri:**
    *   *Faz Özet Çubukları:* Ana fazları temsil eden, kenarları aşağı doğru kıvrılan MS Project stili özet çubukları.
    *   *Milestone (Kilometre Taşları):* Sarı elmas sembolleriyle gösterilen sıfır süreli kritik onay noktaları.
    *   *Görev İlerleme Göstergeleri:* Görev çubuklarının içinde, görevin tamamlanma durumunu (%100 tamamlandı, %50 devam ediyor, %0 bekliyor) gösteren yarı saydam dolgu barları.
    *   *Ortogonal Bağımlılık Çizgileri:* Görevler arasındaki öncül-ardıl (dependency) ilişkilerini gösteren dinamik SVG okları. Kritik yoldaki bağımlılıklar kalın kırmızı çizgiyle vurgulanır.
    *   *Etiketler:* Gantt barlarının hemen sağında sorumlu kişinin adı in-line olarak yazar.

### 3. İş Kırılım Yapısı & Görev Tablosu (WBS Grid)
*   Görev ekleme, düzenleme ve silme yeteneğine sahip interaktif tablo.
*   Öncelik derecelerine (Düşük, Orta, Yüksek, Kritik) göre renk kodlu etiketler.
*   Görev adı, sorumlu kişi ve öncelik durumuna göre arama ve filtreleme.
*   Kilometre taşı (Milestone) belirleme seçeneği.

### 4. Bütçe Takibi ve Maliyet Yönetimi
*   **Kategori Dağılımı Kartı:** Projenin toplam planlanan bütçesi ile o ana kadar gerçekleşen harcamaların dökümü. Bu alanda da değiştirilebilir toplam bütçe göstergesi ve edit butonu yer alır.
*   **Maliyet Karşılaştırma Grafiği:** Ekip üyelerinin planlanan bütçe limitleri ile harcanan tutarlarını karşılaştıran dinamik bar grafik.

### 5. Kanban Tahtası (Kanban Board)
*   Görevlerin durumlarına göre (`Bekliyor`, `Devam Ediyor`, `Tamamlandı`) üç farklı sütunda görselleştirilmesi.
*   Sütunlar arası geçişleri tetikleyen hızlı aksiyon butonları. Kanban üzerindeki güncellemeler anlık olarak dashboard verilerini ve Gantt şemasını günceller.

### 6. Risk Yönetim Matrisi (Risk Register)
*   Tedarik zinciri veya termal throttling gibi teknik risklerin yönetildiği alan.
*   Olasılık ve Etki seviyelerine göre dinamik olarak hesaplanan Risk Derecesi (Skoru).
*   Risk azaltma (Mitigation) eylem planlarının girilebileceği risk yönetim modülü.

### 7. Donanım Vitrini & Termal Stres Testi Simülatörü
ApexDrive Pro'nun aktif maglev fanlı ve CNC gövdeli termal yapısını test eden canlı telemetry ekranı:
*   **Telemetry Göstergeleri:** Gerçek zamanlı SSD Sıcaklığı (°C), Maglev Fan Hızı (RPM) ve Veri Yazma Hızı (MB/s).
*   **Stres Testi Akışı:**
    1.  SSD veri yazma yükü altında ısınmaya başlar (sıcaklık her 350 ms'de 1-2°C artar).
    2.  Sıcaklık **50°C**'ye ulaştığında Maglev PWM fanı devreye girer ve 4500 RPM hızla dönmeye başlar.
    3.  Sıcaklık **70°C** kritik eşiğine ulaştığında SSD kendini korumak için **Termal Throttling** moduna geçer; yazma hızı 7100 MB/s'den 3200 MB/s'ye düşürülür ve arayüzde kırmızı alarm göstergeleri yanıp söner.

### 8. Jira Backlog & Export Modülü
*   Jira standartlarına uygun backlog yapısı oluşturma, düzenleme ve Story Point (SP) atama.
*   Hazırlanan backlog verilerini tek tıkla **CSV** veya **JSON** formatında dışa aktarma (Jira Import uyumlu).

---

## 📊 Proje Veri Yapısı ve Hiyerarşisi

### FAZ 1: BAŞLATMA VE PLANLAMA (Zaman Aralığı: G16-25)
*Genel Sorumlu: Batuhan Özdoğan*

1.  **Pazar analizi ve rakip harici SSD/Hub benchmark testleri (Batuhan Özdoğan)**
    *   Süre: 3 Gün (G16-18) | Öncül: Yok | Durum: Tamamlandı | Durum: Kritik Yol
2.  **M1: Endüstriyel Tasarım ve Isı Dağılımı (CNC) Onayı (Halil İbrahim Kahraman)**
    *   Süre: 1 Gün (G19) | Öncül: Pazar Analizi | Durum: Tamamlandı | Durum: Kilometre Taşı
3.  **Teknik Gereksinim Dokümanı ve Ürün Kapsam Bildirimi (Batuhan Özdoğan)**
    *   Süre: 2 Gün (G19-20) | Öncül: Pazar Analizi | Durum: Tamamlandı | Durum: Kritik Yol
4.  **Kullanıcı persona tanımlamaları ve anket çalışmaları (Batuhan Özdoğan)**
    *   Süre: 2 Gün (G19-20) | Öncül: Pazar Analizi | Durum: Tamamlandı
5.  **Patent ve telif hakkı taramalarının yapılması (Halil İbrahim Kahraman)**
    *   Süre: 1 Gün (G20) | Öncül: M1 Onayı | Durum: Tamamlandı
6.  **Proje Başlatma Belgesinin (Project Charter) İmzalanması (Batuhan Özdoğan)**
    *   Süre: 1 Gün (G21) | Öncül: Teknik Gereksinim | Durum: Tamamlandı
7.  **Paydaş analizi ve iletişim planının oluşturulması (Batuhan Özdoğan)**
    *   Süre: 2 Gün (G22-23) | Öncül: Proje Başlatma Belgesi | Durum: Tamamlandı
8.  **Bütçe kırılım yapısının (CBS) ve maliyet hedeflerinin belirlenmesi (Batuhan Özdoğan)**
    *   Süre: 1 Gün (G23) | Öncül: Proje Başlatma Belgesi | Durum: Tamamlandı
9.  **Risk yönetim planı ve ilk risk matrisinin hazırlanması (Halil İbrahim Kahraman)**
    *   Süre: 2 Gün (G24-25) | Öncül: Paydaş Analizi | Durum: Tamamlandı

### FAZ 2: TASARIM VE DONANIM AR-GE (Zaman Aralığı: G26-40)
*Genel Sorumlu: Halil İbrahim Kahraman*

10. **Alüminyum gövde 3D CAD çizimi ve termal simülasyon testleri (Halil İbrahim Kahraman)**
    *   Süre: 5 Gün (G26-30) | Öncül: Risk Yönetim Planı | Durum: Devam Ediyor | Durum: Kritik Yol
11. **Intel Goshen Ridge tabanlı Thunderbolt 4 şematik tasarımı (Donanım Uzmanı)**
    *   Süre: 4 Gün (G28-31) | Öncül: Risk Yönetim Planı | Durum: Devam Ediyor
12. **PCIe Gen4 hatları ve katmanlı PCB layout çizimi (Donanım Uzmanı)**
    *   Süre: 5 Gün (G31-35) | Öncül: CAD Çizimi | Durum: Bekliyor | Durum: Kritik Yol
13. **M2: İlk Donanım Prototipi (PCB v1.0) Üretim Onayı (Halil İbrahim Kahraman)**
    *   Süre: 1 Gün (G36) | Öncül: PCB Layout | Durum: Bekliyor | Durum: Kilometre Taşı
14. **Sinyal bütünlüğü (SI) ve güç bütünlüğü (PI) simülasyonları (Donanım Uzmanı)**
    *   Süre: 4 Gün (G36-39) | Öncül: PCB Layout | Durum: Bekliyor
15. **Komponent tedarik listesinin (BOM) kesinleştirilmesi (Batuhan Özdoğan)**
    *   Süre: 2 Gün (G39-40) | Öncül: Sinyal Bütünlüğü | Durum: Bekliyor

### FAZ 3: GÖMÜLÜ YAZILIM VE ENTEGRASYON (Zaman Aralığı: G41-50)
*Genel Sorumlu: Gömülü Yazılım (Kıdemli Geliştirici)*

16. **ARM tabanlı NVMe kontrolcü çekirdek yazılımının yazılması (Kıdemli Geliştirici)**
    *   Süre: 5 Gün (G41-45) | Öncül: Sinyal Bütünlüğü | Durum: Bekliyor | Durum: Kritik Yol
17. **TRIM ve Aşınma Dengeleme algoritmalarının entegrasyonu (Kıdemli Geliştirici)**
    *   Süre: 3 Gün (G44-46) | Öncül: NVMe Çekirdek Yazılımı | Durum: Bekliyor
18. **Thunderbolt 4 köprü denetleyicisi firmware konfigürasyonu (Kıdemli Geliştirici)**
    *   Süre: 4 Gün (G45-48) | Öncül: NVMe Çekirdek Yazılımı | Durum: Bekliyor | Durum: Kritik Yol
19. **macOS Plug-and-Play ve Windows Sürücü Uyumluluk Testleri (Kıdemli Geliştirici)**
    *   Süre: 3 Gün (G48-50) | Öncül: Thunderbolt 4 Köprü | Durum: Bekliyor
20. **M3: Firmware v1.0 Alpha Sürümünün Yayını (Batuhan Özdoğan)**
    *   Süre: 1 Gün (G50) | Öncül: Thunderbolt 4 Köprü | Durum: Bekliyor | Durum: Kilometre Taşı

### FAZ 4: TEST, KALİTE GÜVENCE VE KAPANIŞ (Zaman Aralığı: G51-60)
*Genel Sorumlu: PM / QA Ekibi*

21. **Sürekli yük altında termal throttling ve veri transfer stres testleri (Halil İbrahim Kahraman)**
    *   Süre: 4 Gün (G51-54) | Öncül: M3 Alpha Yayını | Durum: Bekliyor | Durum: Kritik Yol
22. **Elektromanyetik Uyumluluk CE/FCC laboratuvar ön testleri (Donanım Uzmanı)**
    *   Süre: 3 Gün (G53-55) | Öncül: Termal Throttling Testleri | Durum: Bekliyor
23. **Düşme, darbe ve fiziksel dayanıklılık Donanım QA testleri (Halil İbrahim Kahraman)**
    *   Süre: 2 Gün (G55-56) | Öncül: Termal Throttling Testleri | Durum: Bekliyor
24. **Seri üretim öncesi son ürün paketleme ve kutu tasarımı onayı (Pazarlama / Ajans)**
    *   Süre: 2 Gün (G56-57) | Öncül: Donanım QA Testleri | Durum: Bekliyor
25. **Proje Kapanış Raporunun hazırlanması ve kazanılan dersler dökümü (Batuhan Özdoğan)**
    *   Süre: 3 Gün (G58-60) | Öncül: Paketleme Onayı | Durum: Bekliyor
26. **M4: Proje Başarı Onayı ve Seri Üretime Devir (Batuhan Özdoğan)**
    *   Süre: 1 Gün (G60) | Öncül: Proje Kapanış Raporu | Durum: Bekliyor | Durum: Kilometre Taşı

---

## 👥 Ekip Kaynakları ve Bütçe Dağılımı

Toplam proje bütçesi (varsayılan ₺850.000), aşağıdaki beş ana ekip kaynağına atanmıştır:

| Çalışan / Ekip | Rol | Günlük Ücret | Planlanan Limit (₺) | Gerçekleşen Harcama (₺) | Durum |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Batuhan Özdoğan** | PM / Proje Yöneticisi | ₺2.500 | ₺120.000 | ₺50.000 | Aktif |
| **Halil İbrahim Kahraman** | Ar-Ge / Mekanik Tasarım | ₺2.000 | ₺250.000 | ₺150.000 | Aktif |
| **Kıdemli Geliştirici** | Gömülü Yazılım Mühendisi | ₺1.800 | ₺200.000 | ₺80.000 | Aktif |
| **Donanım Uzmanı** | Donanım / PCB Mühendisi | ₺1.600 | ₺180.000 | ₺100.000 | Aktif |
| **Pazarlama / Ajans** | Lansman & Pazarlama | ₺1.200 | ₺100.000 | ₺0 | Beklemede |

---

## ⚡ Kurulum ve Çalıştırma

Uygulama, bağımlılığı olmayan (sıfır dependency) bir statik istemci uygulamasıdır. Herhangi bir derleme (build) veya kurulum adımı gerektirmez.

### Yerel Sunucu (Local Server) ile Çalıştırma

Proje dosyalarının tarayıcı güvenlik politikalarını (CORS/ES Modülleri vb.) ihlal etmeden çalışabilmesi için yerel bir HTTP sunucusu üzerinden sunulması önerilir:

1.  Proje dizininde bir terminal açın.
2.  Aşağıdaki komutlardan herhangi biriyle yerel bir sunucu başlatın:

    *   **Node.js yüklüyse:**
        ```bash
        npx http-server -p 8080
        ```
    *   **Python yüklüyse:**
        ```bash
        python -m http.server 8080
        ```
3.  Tarayıcınızda `http://localhost:8080` adresini açarak uygulamayı kullanmaya başlayabilirsiniz.

---

## 💾 Tarayıcı Depolama Yönetimi (Cache Control)

Portal, tarayıcıda yapılan tüm veri değişikliklerini (yeni görev ekleme, bütçe güncelleme, durum değiştirme) otomatik olarak `localStorage` üzerinde yedekler. 

Eğer yeni güncellemelerin veya şablon değişikliklerinin tarayıcınızda görünmediğini fark ederseniz:
*   [app.js](file:///c:/Users/Batuhan/Desktop/GPY/app.js) dosyasındaki `CURRENT_DATA_VERSION` sürüm kodunu güncelleyebilirsiniz. Bu işlem, tarayıcının eski yerel depolama önbelleğini otomatik olarak temizleyerek en güncel şablon verilerinin yüklenmesini sağlar.
#   A p e x D r i v e - P r o  
 #   A p e x D r i v e - P r o  
 