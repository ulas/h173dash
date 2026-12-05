# web-patch

Panelin Vue kaynağı (`web-vue/`) bu depoda yok; `files/www/dash/` yalnız derlenmiş hali.
Grafik bileşeni (LineChart) derlenmiş dosyada doğrudan değiştirildi. Değişikliğin okunur
kaynağı burada: `LineChart.render.js` (Vue render fonksiyonu; derlenmiş paketteki
`ui={__name:"LineChart",...}` nesnesinin yerine konur, paketin içindeki kısaltılmış Vue
yardımcılarını kullanır: `O`=computed, `ge`=ref, `X`=createVNode).

Özellikler: monoton kübik yumuşak eğri (ölçülmeyen tepe çizmez), renk geçişli alan
dolgusu, üzerine gelince dikey çizgi + saat + tüm değerler, veriye göre otomatik eksen
(sinyalde en dar aralık: RSRP 20 dB, SINR ~11 dB), sağ eksen serileri kesikli çizgi,
verisi olmayan seri açıklamada soluk "veri yok".

Vue kaynağı yeniden oluşturulursa bu dosya `src/components/LineChart.vue`'ya taşınmalıdır;
aksi halde bir sonraki derleme bu değişikliği siler.

## Renkler (hx21 paleti, beyaz kart üzerinde kontrast)

| Seri | Renk | Desen | Kontrast |
|---|---|---|---|
| Modem ↓ · 5G RSRP | adaçayı `#6D9886` | düz + dolgu | 3.24:1 |
| Modem ↑ · 5G SINR | koyu adaçayı `#4A6B5D` | kesikli | 5.91:1 |
| WAN ↓ · LTE RSRP | koyu tan `#6C5A3C` | düz | 6.63:1 |
| WAN ↑ · LTE SINR | tan `#A4885B` | kesikli | 3.36:1 |

Grafik çizgileri için WCAG 1.4.11 en az 3:1 ister. Paletin `#B39C76` tanı (2.65:1) ve
eski `#C7B495` (2.02:1) bu sınırın altında kaldığı için aynı tonun koyu karşılıkları kullanıldı.
Aynı desendeki seriler hem renk tonuyla hem açıklıkla ayrışır (düz 2.05:1, kesikli 1.76:1);
yukarı/aşağı yön ayrıca çizgi deseniyle gösterilir, yalnız renge dayanılmaz.
Metinler: eksen `#6A6A6A` 5.41:1, ipucu `#3C3C3C` 11.03:1 / `#212121` 16.10:1 (gerekli 4.5:1).
