# MaqamID 3.5

Sabit perdeler görünümünde soldaki sapta icra, sağdaki sapta seçilen makam gösterilir. Her kırmızı nokta yaklaşık 40 ms ses ölçümüdür. Dikey konum perde sapmasını gösterir. Yatay konum noktaları ayırmak için rastgele dağıtılır. Makamı tanı bölümünden bir makam seçip sağdaki işaretlere dokunarak sesleri dinleyebilirsin.

Son perde, karar adayı, seyir ve perde dağılımında Batı notası ile yaklaşık Türk perde adı birlikte gösterilir. Referans G3 = Rast, A3 = Dügâh, G4 = Gerdâniye. Otomatik karar oktavı icradan tahmin edilir.

index.html dosyasını güncel bir tarayıcıda aç. Mikrofon izni için gerekirse bu dizinde `python3 -m http.server 8000 --bind 127.0.0.1` çalıştır ve http://127.0.0.1:8000 adresine git. Ses tarayıcıda işlenir. İnternet bağlantısı gerekmez.

- Örnek seç menüsünden bir makam seç. Ses oynatıcısı ile dinle veya Kayıt aç ile tek sesli bir dosya yükle. Dosya biçimi desteği tarayıcıya bağlıdır.
- Başlangıç ve bitişi kaydır. Kaydırıcıyı bırakınca önbellekteki 40 ms aralıklı perde ölçümleri seçime göre tekrar değerlendirilir. Tüm kayıt ile başa dön. Kesim sınırlarında analiz penceresi yaklaşık 46 ms taşabilir. Seçimi dinle düğmesi tarayıcının zaman güncellemesine göre durur, kısa bir taşma olabilir.
- Mikrofonla icrada gerçek karar noktasında Cümleyi bitir düğmesini kullan. Mikrofonu kapat düğmesi geçici tahmini korur.
- Son perdeye verilen ek ağırlığı açıp kapat. Karar seçimini elle değiştirerek ilk üç adayın dizi uyumunu ve sıralama payını karşılaştır. Frekans aralığını ve hassasiyeti kaydı açmadan önce ayarla. Akort değişikliği analizi sıfırlar.
- JSON çıktısında selection ve nota zamanları kaydın başından itibaren saniye, c MIDI nota numarasının 100 katı, tonic Do perdesinden itibaren sent, rankingShare ise 0–1 arası göreli paydır.

## Sınırlar ve testler

Sistem sekiz makamın yaklaşık perde ve seyir profillerini karşılaştırır. Birden çok ses, geçkiler ve kapsam dışındaki makamlar yanıltıcı sonuç verebilir. Sıralama payı kalibre edilmiş olasılık değildir. En az dört farklı perde ve 1,6 saniye kullanılabilir ses gerekir. Uzun kayıtlar bellekte çözümlenir.

Node.js 22+ ile `node smoke.cjs` sekiz sentetik WAV örneğini DOM ve ses çözücü taklitleriyle sınar. Kısa seçim, tüm kayda dönüş ve karar ağırlığı kontrollerini de çalıştırır. Fiziksel mikrofon ve gerçek tarayıcı testi yapılmadı.

`node benchmark.cjs > results.json` ilk sürüm (original.html, old) ve güncel sürümü (index.html, new) karşılaştırır. 126 sentetik ses penceresi ve dört farklı tondan toplam 32 yapay ezgi kullanılır. Yeni sürüm sonuçları V2 ile aynıdır. V2 kaynak dosyası v2.html olarak saklanmıştır. Testler gerçek icralardaki başarıyı ölçmez.
