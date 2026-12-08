# Оригінальні фото/відео сайту events.miaso.ca (до різдвяного оновлення)

Стан на 2026-12-07. Відкат: `git checkout backup-before-christmas-photos` (коміт 1e33e83) або `git revert` комітів після нього.

| Місце на сторінці | Компонент | Файл |
|---|---|---|
| Hero: постер відео | Hero.jsx | src/assets/photos/hero-video-poster.jpg |
| Hero: відео | Hero.jsx | src/assets/videos/valentina-intro.mp4 |
| Картка Office Lunches | CateringOptions.jsx | src/assets/photos/catering-lunches-venue.jpg |
| Картка Shareable Platters | CateringOptions.jsx | src/assets/photos/catering-platter-tray.webp |
| Картка Individual Cups & Boats | CateringOptions.jsx | src/assets/photos/catering-cups-lineup.webp |
| Картка Mobile Cart | CateringOptions.jsx | src/assets/photos/catering-cart-wide.webp |
| Картка Full-Service Catering | CateringOptions.jsx | src/assets/photos/catering-fullservice-tablewide.webp |
| «You Manage the Event…» (карусель із 5 фото) | WhyMiaso.jsx | src/assets/photos/gallery/mixed-canapes-trio-spread.jpg, tuna-tartare-cucumber-cups.jpg, salmon-skewers-lime.jpg, prosciutto-blackberry-brie-skewers.jpg, cheese-skewers-mirror.jpg |
| «Trusted for Events…» відео | SocialProof.jsx | src/assets/videos/client-event-clip.mp4 |

## Що змінено у різдвяному оновленні (2026-12-07)

| Слот | Було | Стало |
|---|---|---|
| Карусель «You Manage the Event» | 5 фото (див. вище) | + перший слайд `gallery/christmas-wreath-board.jpg` (IMG_6847) |
| Картка Full-Service | `catering-fullservice-tablewide.webp` | `catering-fullservice-christmas.webp` (IMG_6870) |
| Відео «Trusted for Events…» | `client-event-clip.mp4` | `christmas-event-clip.mp4` (14.7 с, 6 кадрів, fade-переходи) |

Старі файли залишені в `src/assets`. Відкат: `git revert <commit>` або `git checkout backup-before-christmas-photos`.

### Доповнення (2026-12-07, друга ітерація)
- Карусель «You Manage the Event»: усі 5 старих літніх фото замінено різдвяними (6 слайдів: `christmas-*.jpg` у `gallery/`). Старі `gallery/*.jpg` лишились у репо — для відкату поверни імпорти в `WhyMiaso.jsx`.
- Картка Full-Service: тепер тріптих (банкетна вітрина з гостями + фруктова вітрина + святковий стіл), щоб показати масштаб.

### Доповнення 3 (2026-12-07)
Карусель переробили на 5 різних кадрів (віночок по центру, подарункова коробка, тарталетки, круасани, фрукти) — без повторів віночка. Мозаїка Full-Service: 3 різні яскраві кадри (віночок із руками, десертні склянки, бурякове карпаччо).

### Доповнення 4 (2026-12-07)
Карусель WhyMiaso: рамка НЕ змінювалась (початкова: ~512×381 на десктопі, 16:10 на мобільному). П'ять різних слайдів (всі горизонтальні): `christmas-wreath-board`, `event-candles-greenery-spread`, `event-bruschetta-cocktails`, `event-styling-details`, `event-service-table`, `event-blini-miaso-card` (фото, надіслані власником 2026-12-07). Картка Full-Service: одне широке фото всього святкового столу (`catering-fullservice-christmas.webp`). Відкат — тег `backup-before-christmas-photos`.

### Доповнення 5 (2026-12-07)
Картки форматів перейменовано за пропозицією Валі: Office Gatherings & Holiday Parties / Grazing Platters & Drop-Off Catering / Individually Packed Treats & Team Gifting / Mobile Cart Live Service (Full-Service без змін). Нові фото карток: `catering-holiday-gathering.webp`, `catering-grazing-wreath.webp`, `catering-team-gifting.webp`. Старі файли карток (`catering-lunches-venue.jpg`, `catering-platter-tray.webp`, `catering-cups-lineup.webp`) лишились в `src/assets/photos/` — для відкату поверніть імпорти та старі назви в `CateringOptions.jsx`, `QuickCaptureForm.jsx`, `FinalForm.jsx`. Карусель: порядок брускети → свічки → тарілка з лускунчиком → обслуговування → млинці.
