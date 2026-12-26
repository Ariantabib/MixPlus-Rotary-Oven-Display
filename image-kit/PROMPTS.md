# پرامت‌های ساخت تصاویر MIX+

برای هر یک از **۵۰ تصویر قابل‌تعویضی که با کد ساخته شده**، اینجا یک پرامت کامل و جدا هست. هر پرامت همه‌چیز را در خودش دارد (شکل، سبک، رنگ، نور، زاویه و پس‌زمینه‌ی مشکی) و لازم نیست چیزی به آن اضافه کنید.

![همه‌ی تصاویر فعلی](overview.jpg)

## میت‌پراب — `mode_meat_probe.png`

یکی از تصاویر نهایی حالت‌های پخت را به‌عنوان مرجع جنس و نور ضمیمه کنید. خروجی را با نام `mode_meat_probe.png` بفرستید تا پس‌زمینه‌اش برش بخورد و نسخهٔ شفاف برای سایت آماده شود.

```text
Create a square 1024 × 1024 product icon for the Meat Probe mode on a MIX+ built-in oven's circular control display. Show one realistic wired oven meat probe: a tapered brushed stainless-steel needle pointing down-left, a short reinforced charcoal grip with a slim teal #0FA99C collar, and one short dark braided cable curving up and to the right into a small silver oven jack plug. The entire cable and both ends must be visible. Use a restrained three-quarter product view with clear edges, soft studio highlights, and simple bold silhouettes that are readable at small size. Place the full assembly in the centre with at least 12% empty space on each side. The reference is for material and lighting only. Place the probe on a uniform pure black #000000 background from edge to edge, with no cast shadow, text, frame, food, hands, or other objects. Keep the cable visibly separated from the black background with a fine neutral rim light.
```

## روش کار
1. پرامت هر تصویر را از داخل کادرش کپی کنید و در ابزار ساخت عکس (ChatGPT، Gemini، Midjourney و…) بچسبانید. پرامت‌ها انگلیسی‌اند، چون مدل‌های عکس معمولاً انگلیسی را دقیق‌تر می‌فهمند.
2. اگر ابزارتان عکس مرجع قبول می‌کند، عکس فعلی را هم از `current/png` ضمیمه کنید تا ایده و چیدمان همان بماند (اختیاری). برای `home_cook` این کار را نکنید، چون شکل جدیدش عمداً فرق دارد.
3. عکس را **مربع (1:1)** و حداقل 1024×1024 بسازید. در Midjourney آخر پرامت `--ar 1:1` بگذارید. اگر ابزارتان گفت پرامت طولانی است، اول بخش `QUALITY` را حذف کنید و بخش‌های مربوط به خود شکل و `BACKGROUND` را نگه دارید.
4. عکس را **دقیقاً با همان نامی** که بالای هر پرامت نوشته شده در پوشه‌ی **`image-kit/new`** ذخیره کنید. پسوند باید `.png` یا `.jpg` با حروف کوچک باشد. اگر از یک تصویر هر دو باشد، PNG نشان داده می‌شود.
5. شبیه‌ساز را **روی کامپیوتر خودتان** با `F5` تازه کنید. عکس جدید خودکار جای قبلی می‌نشیند.
6. برای سایت آنلاین، عکس باید نهایی شود (بخش [نهایی کردن عکس‌ها](#final)).

اگر عکسی را دوست نداشتید، فایلش را از `new` بردارید و صفحه را تازه کنید تا تصویر قبلی برگردد.

## پوشه‌ها
| پوشه | محتوا |
|---|---|
| `current/png` | همه‌ی تصاویر فعلی، PNG با پس‌زمینه‌ی مشکی |
| `current/jpg` | همان تصاویر، JPG با پس‌زمینه‌ی مشکی |
| `new` | **عکس‌های جدید را اینجا بگذارید** (پیش‌نمایش روی کامپیوتر خودتان) |
| `originals` | عکس اصلیِ عکس‌های نهایی‌شده (فقط روی کامپیوتر شما، در GitHub نیست) |
| `cutout` | PNG نهایی با پس‌زمینه‌ی شفاف، 1024×1024 |
| `../assets/ui` | نسخه‌ی سبک WebP که برنامه و سایت نشان می‌دهند |

<a id="final"></a>

## نهایی کردن عکس‌ها
ابزار `make_images.py` پس‌زمینه‌ی مشکی را شفاف می‌کند، نور و هاله‌ها را نیمه‌شفاف نگه می‌دارد، اندازه‌ی همه را یکدست می‌کند و PNG و WebP می‌سازد:
1. عکس را با نام درست (مثلاً `ic_time.jpg`) از `new` به `originals` منتقل کنید.
2. در پوشه‌ی شبیه‌ساز این دستور را اجرا کنید:

```powershell
python image-kit/make_images.py
```

3. تغییرات را کامیت و پوش کنید.

یا فقط عکس‌ها را (با هر نامی) در `new` بگذارید و از Claude بخواهید همه‌ی این کارها را انجام دهد.

## نکته‌ها
- **نام فایل:** ویندوز معمولاً پسوند فایل را پنهان می‌کند. اگر پسوند را نمی‌بینید، موقع تغییر نام فقط بنویسید `rec_pizza`، وگرنه نام فایل `rec_pizza.png.png` می‌شود و شبیه‌ساز پیدایش نمی‌کند. فایل WebP یا JPEG را در Paint باز کنید و با فرمت PNG یا JPG ذخیره کنید. اگر پسوند فایل `.jpeg` شد، آن را به `.jpg` تغییر دهید.
- **پس‌زمینه:** باید مشکی خالص باشد. اگر مشکیِ عکس خیلی کم روشن‌تر از `#000000` باشد، شبیه‌ساز روی نمایشگر آن را مشکی نشان می‌دهد. خاکستریِ واضح را با [پرامت‌های اصلاح](#fix) درست کنید.
- **فقط حالت تیره:** عکس‌های جدید و نهایی روی نمایشگر فقط در حالت تیره دیده می‌شوند. حالت روشن همان آیکون‌های قبلی را نشان می‌دهد. رینگ ولوم و آیکون مرورگر به این حالت‌ها ربطی ندارند.
- **اولویت:** اگر قبلاً عکسی را از تب «تصاویر» گذاشته‌اید، همان نشان داده می‌شود. برای دیدن عکس پوشه‌ی `new`، در آن تب «بازگشت به دمو» را بزنید.
- **لوگو:** پرامت ندارد، چون لوگوی واقعی برند شماست و هوش مصنوعی ممکن است شکل و نوشته‌اش را خراب کند. نسخه‌های PNG و JPG آن در `current` هست.
- **فن چرخان:** چهار حالتی که فن دارند (`mode_fan`، `mode_pizza`، `mode_grillfan` و `mode_defrost`) به دو لایه تقسیم می‌شوند: `…_base` (بدون پره) و `…_blades` (فقط پره‌ها). برنامه فقط لایه‌ی پره‌ها را می‌چرخاند. اگر عکس یکی از این‌ها را عوض کردید، شعاع‌های `FAN` در `make_images.py` را هم بررسی کنید.
- **چراغ روشن و خاموش:** این دو عکس PNG شفاف در `originals` هستند. ابزار، چراغ خاموش را خودکار و دقیق روی چراغ روشن تنظیم می‌کند. فایل‌های `cutout` خروجی‌اند و هر بار از نو ساخته می‌شوند. برای ویرایش، PNG شفاف و 1024×1024 را در `originals` (یا `new`) بگذارید، نه در `cutout`.
- **`home_cook` و `mode_conv`:** شکل فعلی‌شان یکی است. در پرامت‌ها عمداً جدا شده‌اند: «پخت دستی» یک فر کامل با ولوم است و «پخت معمولی» آیکون فنیِ المنت‌ها.
- **گرافیک‌های متحرک:** ۵ تصویر `live_…` در `current` فقط نمونه‌اند و پرامت ندارند: ثانیه‌شمار ساعت، نشانگر جای منو، کمان دما، کمان زمان و حلقه‌ی پخت. این‌ها لحظه‌به‌لحظه با عدد و چرخش ولوم تغییر می‌کنند و یک عکس ثابت نمی‌تواند جایشان را بگیرد. حلقه‌ی نگه‌داشتن ولوم، سایه‌ها و براقیِ شیشه هم جلوه‌های کدی‌اند و تصویر نمونه ندارند.

## فهرست
✅ یعنی عکس نهایی آن در برنامه هست. بقیه فعلاً همان آیکون کدی‌اند.

**منوی خانه:** [✅ پخت دستی](#p-home-cook) · [✅ دستور پخت](#p-home-recipes) · [✅ کاربردی](#p-home-practical) · [✅ چراغ فر: خاموش](#p-home-lamp-off) · [✅ چراغ فر: روشن](#p-home-lamp-on) · [✅ تنظیمات](#p-home-settings) · [✅ ادامه پخت](#p-home-resume)

**حالت‌های پخت:** [✅ پخت معمولی (المنت بالا + پایین)](#p-mode-conv) · [✅ هوای داغ (حلقوی + فن)](#p-mode-fan) · [✅ پیتزا (پایین + حلقوی + فن)](#p-mode-pizza) · [✅ گریل](#p-mode-grill) · [✅ گریل با فن](#p-mode-grillfan) · [✅ سیخ گردان (گریل + سیخ)](#p-mode-spit) · [✅ المنت پایین](#p-mode-bottom) · [✅ المنت بالا](#p-mode-top) · [✅ یخ‌زدایی (فقط فن)](#p-mode-defrost)

**غذاها (دستور پخت):** [✅ پیتزا](#p-rec-pizza) · [✅ کیک](#p-rec-cake) · [✅ مرغ بریان](#p-rec-chicken) · [✅ نان](#p-rec-bread) · [✅ کوکی](#p-rec-cookie) · [✅ ماهی](#p-rec-fish) · [✅ لازانیا](#p-rec-lasagna) · [✅ سبزیجات کبابی](#p-rec-veg)

**کاربردی:** [✅ یخ‌زدایی](#p-pr-defrost) · [✅ گرم نگه‌داشتن](#p-pr-keepwarm) · [✅ ورآوردن خمیر](#p-pr-dough) · [✅ برنامه‌های من](#p-pr-saved)

**حین پخت و پایان پخت:** [✅ دما](#p-ic-temp) · [✅ زمان پخت](#p-ic-time) · [✅ توقف پخت](#p-ic-stop) · [✅ هشدار](#p-warn) · [✅ ۵ دقیقه بیشتر](#p-ic-plus) · [✅ ذخیره در برنامه‌های من](#p-ic-save) · [✅ بازگشت به خانه](#p-ic-home) · [✅ سرپوش غذا (نوش جان!)](#p-chef)

**آیکون‌های ریز: تنظیمات و فهرست‌ها:** [زبان](#p-set-lang) · [ساعت](#p-set-clock) · [تاریخ](#p-set-date) · [حساسیت ضربه](#p-set-knock) · [ظاهر صفحه](#p-set-theme) · [حالت تیره](#p-ic-moon) · [حالت روشن](#p-ic-sun) · [شروع فوری](#p-ic-play) · [شروع با تأخیر](#p-ic-delay)

**نشانگرهای خیلی ریز:** [نشانگر روشن بودن چراغ](#p-ui-lamp) · [تیک انتخاب](#p-ui-check) · [روشن کردن فر](#p-ui-power) · [آیکون تب مرورگر](#p-favicon)

**رینگ فلزی ولوم:** [رینگ استیل](#p-knob-ring)

**کمکی:** [پرامت‌های اصلاح](#fix)

---

# منوی خانه

آیکون‌های بزرگ منوی اصلی. همه یک خانواده‌اند: سه‌بعدی، سرامیک سفید و لعاب فیروزه‌ای.

<a id="p-home-cook"></a>

## ۱. پخت دستی

<img src="current/png/home_cook.png" width="140" alt="home_cook">

- **نام فایل:** `home_cook.png` (یا `home_cook.jpg`)
- **محل نمایش:** منوی خانه، وسط صفحه، ۲۴۴ پیکسل

```text
Create one premium 3D interface icon: a built-in oven, meaning "manual cooking".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
A single compact built-in oven seen from the front, simplified into a friendly, iconic object.
- Body: one chunky rounded square in white ceramic with large rounded corners.
- Control strip: a slim white panel across the top 20% of the body. Exactly one round control knob sits in its centre: a thick teal enamel disc with one short white pointer mark pointing straight up. There is nothing else on the strip.
- Handle: one thick horizontal white bar with rounded ends, directly below the control strip, about 60% of the body width.
- Window: one large rounded-rectangle opening filling most of the door below the handle. The inside is pure black.
- Heat: inside the window, one zigzag heating tube near the top and an identical one near the bottom. Both glow orange #FF8A3D with an amber core #FFC078 and cast a small warm glow only inside the window. The space between them is empty and black.
- Detail size: the knob's pointer mark and the heating tubes may be about 3% of the image width thick.
The teal knob and the two orange elements are the only coloured parts.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at about 184 x 184 px on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; thin or fragile details, busy textures, scratches, chrome mirror reflections, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-home-recipes"></a>

## ۲. دستور پخت

<img src="current/png/home_recipes.png" width="140" alt="home_recipes">

- **نام فایل:** `home_recipes.png` (یا `home_recipes.jpg`)
- **محل نمایش:** منوی خانه، وسط صفحه، ۲۴۴ پیکسل

```text
Create one premium 3D interface icon: a chef's hat, meaning "recipes".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One classic, puffy chef's hat (toque), seen straight from the front and perfectly symmetrical.
- Crown: exactly three large, soft, rounded lobes: one bigger lobe in the centre that rises highest, and one smaller lobe on each side. They look like smooth inflated ceramic, with exactly two gentle creases where the lobes meet.
- Band: one straight, thick, slightly narrower white band below the crown, about 28% of the hat's total height, with softly rounded lower corners and a clear step where it meets the crown.
- Accent: one short horizontal teal enamel bar with fully rounded ends, centred on the band and about 35% of the band width, raised slightly like an inlaid badge.
No face, no head, no moustache, no spoon and no steam: just the hat.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at about 184 x 184 px on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; thin or fragile details, busy textures, scratches, chrome mirror reflections, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-home-practical"></a>

## ۳. کاربردی

<img src="current/png/home_practical.png" width="140" alt="home_practical">

- **نام فایل:** `home_practical.png` (یا `home_practical.jpg`)
- **محل نمایش:** منوی خانه، وسط صفحه، ۲۴۴ پیکسل

```text
Create one premium 3D interface icon: four rounded tiles, meaning "practical functions".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
Exactly four identical rounded-square tiles in a tidy 2 x 2 grid, seen straight from the front. Together they form the one subject of the icon.
- All tiles have the same size, the same large corner radius (about 30% of the tile width) and the same thickness. The gap between tiles is about 22% of one tile's width, equal horizontally and vertically.
- Top-left, bottom-left and bottom-right tiles: thick open frames in satin white ceramic with a pure black empty centre (like rounded picture frames). The frame thickness is about 18% of the tile width.
- Top-right tile: a completely solid, gently pillowed tile in polished teal enamel with one broad, soft highlight on its upper-left area, as if it were the selected one.
No symbols or pictures inside the tiles. The grid is exactly straight and not rotated.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at about 184 x 184 px on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; thin or fragile details, busy textures, scratches, chrome mirror reflections, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-home-lamp-off"></a>

## ۴. چراغ فر: خاموش

<img src="current/png/home_lamp_off.png" width="140" alt="home_lamp_off">

- **نام فایل:** `home_lamp_off.png` (یا `home_lamp_off.jpg`)
- **محل نمایش:** منوی خانه و منوی حین پخت، وقتی چراغ خاموش است، ۲۴۴ پیکسل

```text
Create one premium 3D interface icon: a switched-off light bulb, meaning "oven light is off".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One classic round light bulb standing upright with its base at the bottom, seen straight from the front and perfectly symmetrical.
- Glass: a large, almost spherical bulb that narrows smoothly into a short neck, about 55% of the image height in total. It is drawn as a thick, smooth outline of frosted light-grey glass (#8A929B), with a pure black, empty, unlit inside. One soft curved highlight on the upper left of the outline shows that it is glass. There is no filament.
- Base: below the neck, exactly two thick horizontal white ceramic bars with rounded ends and a clear gap between them. The lower bar is a little shorter than the upper one.
The bulb is clearly OFF: no yellow, no orange, no glow, no rays. The glass is dimmer than the white base, but its full outline is still easy to see on black.
POSITION: this is one half of an on/off pair, and the ON version adds light rays around the glass. Centre the bulb horizontally, with the top of the glass 15% below the top edge of the image and the end of the base about 10% above the bottom edge. Leave the space above and beside the glass black and empty. This position is more important than exact vertical centring.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at about 184 x 184 px on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 75% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; any light, glow, rays or yellow colour, filament, screw threads, cables, lamp shades, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-home-lamp-on"></a>

## ۵. چراغ فر: روشن

<img src="current/png/home_lamp_on.png" width="140" alt="home_lamp_on">

- **نام فایل:** `home_lamp_on.png` (یا `home_lamp_on.jpg`)
- **محل نمایش:** منوی خانه و منوی حین پخت، وقتی چراغ روشن است، ۲۴۴ پیکسل. **بعد از `home_lamp_off` بسازید و آن عکس را ضمیمه کنید**

```text
Create one premium 3D interface icon: a glowing light bulb, meaning "oven light is on".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One classic round light bulb standing upright with its base at the bottom, seen straight from the front and perfectly symmetrical.
- Glass: a large, almost spherical bulb that narrows smoothly into a short neck, about 55% of the image height in total. It is completely filled with warm, even light: golden yellow #FFD56B with a brighter cream-white centre. There is no filament.
- Base: below the neck, exactly two thick horizontal white ceramic bars (#EEF1F5) with rounded ends and a clear gap between them. The lower bar is a little shorter than the upper one.
- Rays: exactly five short golden rays #FFD56B with rounded ends, about 3.5% of the image width thick and about 5% long, arranged evenly around the upper half of the glass: one straight up, two diagonal, one to the left and one to the right. All have the same clear gap from the glass.
- Glow: one soft, warm golden halo close around the glass, reaching at most 6% of the image width beyond it.
POSITION: this is the ON half of an on/off pair. Centre the bulb horizontally, with the top of the glass 15% below the top edge of the image and the end of the base about 10% above the bottom edge. The rays use the free space above and beside the glass and stay inside the image. If the finished OFF picture (home_lamp_off) is attached, keep exactly the same bulb and base shape, size, position, style and camera, and change only the light in the glass, the halo and the rays.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at about 184 x 184 px on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; filament, screw threads, cables, lamp shades, lens flare, light beams, more or fewer than five rays, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-home-settings"></a>

## ۶. تنظیمات

<img src="current/png/home_settings.png" width="140" alt="home_settings">

- **نام فایل:** `home_settings.png` (یا `home_settings.jpg`)
- **محل نمایش:** منوی خانه، وسط صفحه، ۲۴۴ پیکسل

```text
Create one premium 3D interface icon: a gear, meaning "settings".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One single gear wheel seen from the front.
- Body: a thick, solid ring of satin white ceramic with exactly 8 identical, evenly spaced, wide teeth. The teeth are short, chunky and slightly trapezoid with strongly rounded corners. One tooth points exactly up, so the gear is left-right symmetrical. Tooth height is about 14% of the gear radius.
- Centre: a separate thick ring of polished teal enamel sits in the middle of the gear, with a pure black hole in its centre. The outer diameter of the teal ring is about 38% of the gear diameter. A fine, dark, even gap separates the teal ring from the white body.
Only one gear, with no second gear, no wrench, no screws and no engraved lines.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at about 184 x 184 px on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; thin or fragile details, busy textures, scratches, chrome mirror reflections, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-home-resume"></a>

## ۷. ادامه پخت

<img src="current/png/home_resume.png" width="140" alt="home_resume">

- **نام فایل:** `home_resume.png` (یا `home_resume.jpg`)
- **محل نمایش:** منوی خانه، فقط وقتی پخت در جریان است، ۲۴۴ پیکسل

```text
Create one premium 3D interface icon: a play symbol inside a glowing ring, meaning "back to the cooking in progress".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
A round play button seen from the front.
- Ring: one perfect circle made of a thick, smooth, rounded tube that glows evenly orange #FF8A3D with a lighter amber core #FFC078, like a hot heating element. The tube is about 7% of the image width thick and has one small, soft orange glow, at most 4% of the image width wide. The inside of the ring is pure black.
- Play triangle: one solid, chunky triangle of satin white ceramic in the middle, pointing right, with strongly rounded corners and a gentle pillow-like surface. Its height is about 42% of the ring diameter. It is shifted very slightly to the right so it looks optically centred.
A wide black gap separates the triangle from the ring. There is no disc behind the triangle and no teal anywhere.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at about 184 x 184 px on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; thin or fragile details, busy textures, scratches, chrome mirror reflections, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

---

# حالت‌های پخت

این ۹ عکس باید **دقیقاً یک شکل** باشند و فقط قطعه‌های روشنشان فرق کند. اول `mode_conv` را بسازید تا خوب شود. بعد همان عکس را کنار هر ۸ پرامت دیگر ضمیمه کنید تا همه یکدست دربیایند.

<a id="p-mode-conv"></a>

## ۸. پخت معمولی (المنت بالا + پایین)

<img src="current/png/mode_conv.png" width="140" alt="mode_conv">

- **نام فایل:** `mode_conv.png` (یا `mode_conv.jpg`)
- **محل نمایش:** فهرست حالت‌های پخت (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶). **این را اول بسازید**

```text
Create one oven cooking-mode icon: conventional heat (top and bottom heat).

If a reference image is attached, keep its exact layout, proportions and part positions, and redraw it in the style described below.

FIXED OVEN TEMPLATE (identical in all 9 cooking-mode icons: same size, position, proportions, camera and light; only the state of the parts changes):
- FRAME: an oven cavity seen exactly from the front, drawn as one rounded square. Its outer width and height are 76% of the image, the corner radius is 23% of the frame's own width, and the frame is a smooth rounded tube, 4.5% of the image width thick, in satin warm-white ceramic #EEF1F5. The inside of the frame is pure black #000000: no back wall, no racks, no food, no door, no handle, no buttons, no feet.
- TOP ELEMENT: one horizontal zigzag heating tube with 4 even peaks, 50% of the image width, centred, at 29% of the image height measured from the top.
- BOTTOM ELEMENT: the same zigzag tube, 50% of the image width, centred, at 72% of the image height.
- RING ELEMENT: one perfect circular tube exactly in the centre of the image, 27% of the image width in diameter.
- FAN: a small fan inside the ring element: 4 identical curved blades around a round hub, with a clear gap between the blades and the ring.
Never move, resize, add or remove parts, except where this prompt explicitly replaces or adds one.

STATE OF EACH PART IN THIS PICTURE (follow exactly):
- TOP ELEMENT: ON (glowing orange)
- BOTTOM ELEMENT: ON (glowing orange)
- RING ELEMENT: OFF (dark graphite, still visible)
- FAN: OFF (dark graphite, still visible)

The top and bottom elements glow with exactly the same brightness, size and weight, showing even heat from above and below. The ring and the fan in the centre are off.

ON / OFF APPEARANCE (for every part, unless its state above gives different values):
- A heating part that is ON is an emissive orange tube #FF8A3D with a bright amber core #FFC078 and a small, soft, controlled orange glow around it (glow radius at most 4% of the image width). It is about 3.5% of the image width thick and clearly the brightest thing in the picture.
- The fan when ON is bright light teal #5FD8CC with a very faint teal glow. Teal means moving air, so the fan is never orange.
- A part that is OFF is still visible but quiet: matte dark graphite #3A3F46, about 2.5% of the image width thick, with no glow, no highlights and no orange or teal on it. The fan keeps the same shape when it is OFF and is only dark graphite.

STYLE:
Premium, minimal 3D pictogram for the round display of a luxury built-in oven: smooth rounded tubes with a very shallow depth and satin surfaces. Precise, technical and elegant, and as easy to read as a symbol.

CAMERA AND LIGHTING:
Perfectly frontal orthographic view with no tilt, no rotation and no perspective. The frame and the elements are straight, centred and evenly aligned. Soft, even light from the upper left on the white frame and a thin clean highlight along its edge. The frame stays neutral white: only a barely visible trace of orange may touch its inner edge next to a lit part.

QUALITY:
Clean physically based render, razor-sharp edges, perfect anti-aliasing. It is shown at 184 x 184 px in the menu and at 58 x 58 px while cooking; at 58 px the user must still see at a glance which parts are lit.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 76% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; flames, fire, smoke, steam, air-flow lines, arrows (except an arrow tip this prompt explicitly asks for), food, oven racks, oven door, handles, knobs, more or fewer than 4 fan blades, lighting up any part listed as OFF, hiding any part listed as OFF; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-mode-fan"></a>

## ۹. هوای داغ (حلقوی + فن)

<img src="current/png/mode_fan.png" width="140" alt="mode_fan">

- **نام فایل:** `mode_fan.png` (یا `mode_fan.jpg`)
- **محل نمایش:** فهرست حالت‌های پخت (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one oven cooking-mode icon: hot air (ring element with convection fan).

If a reference image is attached, keep its exact layout, proportions and part positions, and redraw it in the style described below.

FIXED OVEN TEMPLATE (identical in all 9 cooking-mode icons: same size, position, proportions, camera and light; only the state of the parts changes):
- FRAME: an oven cavity seen exactly from the front, drawn as one rounded square. Its outer width and height are 76% of the image, the corner radius is 23% of the frame's own width, and the frame is a smooth rounded tube, 4.5% of the image width thick, in satin warm-white ceramic #EEF1F5. The inside of the frame is pure black #000000: no back wall, no racks, no food, no door, no handle, no buttons, no feet.
- TOP ELEMENT: one horizontal zigzag heating tube with 4 even peaks, 50% of the image width, centred, at 29% of the image height measured from the top.
- BOTTOM ELEMENT: the same zigzag tube, 50% of the image width, centred, at 72% of the image height.
- RING ELEMENT: one perfect circular tube exactly in the centre of the image, 27% of the image width in diameter.
- FAN: a small fan inside the ring element: 4 identical curved blades around a round hub, with a clear gap between the blades and the ring.
Never move, resize, add or remove parts, except where this prompt explicitly replaces or adds one.

STATE OF EACH PART IN THIS PICTURE (follow exactly):
- TOP ELEMENT: OFF (dark graphite, still visible)
- BOTTOM ELEMENT: OFF (dark graphite, still visible)
- RING ELEMENT: ON (glowing orange)
- FAN: ON (bright light teal)

All the light is in the centre of the oven: a glowing orange ring with a crisp light-teal fan inside it. Keep the black gap between ring and blades clean so the orange and the teal never mix.

ON / OFF APPEARANCE (for every part, unless its state above gives different values):
- A heating part that is ON is an emissive orange tube #FF8A3D with a bright amber core #FFC078 and a small, soft, controlled orange glow around it (glow radius at most 4% of the image width). It is about 3.5% of the image width thick and clearly the brightest thing in the picture.
- The fan when ON is bright light teal #5FD8CC with a very faint teal glow. Teal means moving air, so the fan is never orange.
- A part that is OFF is still visible but quiet: matte dark graphite #3A3F46, about 2.5% of the image width thick, with no glow, no highlights and no orange or teal on it. The fan keeps the same shape when it is OFF and is only dark graphite.

STYLE:
Premium, minimal 3D pictogram for the round display of a luxury built-in oven: smooth rounded tubes with a very shallow depth and satin surfaces. Precise, technical and elegant, and as easy to read as a symbol.

CAMERA AND LIGHTING:
Perfectly frontal orthographic view with no tilt, no rotation and no perspective. The frame and the elements are straight, centred and evenly aligned. Soft, even light from the upper left on the white frame and a thin clean highlight along its edge. The frame stays neutral white: only a barely visible trace of orange may touch its inner edge next to a lit part.

QUALITY:
Clean physically based render, razor-sharp edges, perfect anti-aliasing. It is shown at 184 x 184 px in the menu and at 58 x 58 px while cooking; at 58 px the user must still see at a glance which parts are lit.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 76% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; flames, fire, smoke, steam, air-flow lines, arrows (except an arrow tip this prompt explicitly asks for), food, oven racks, oven door, handles, knobs, more or fewer than 4 fan blades, lighting up any part listed as OFF, hiding any part listed as OFF; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-mode-pizza"></a>

## ۱۰. پیتزا (پایین + حلقوی + فن)

<img src="current/png/mode_pizza.png" width="140" alt="mode_pizza">

- **نام فایل:** `mode_pizza.png` (یا `mode_pizza.jpg`)
- **محل نمایش:** فهرست حالت‌های پخت (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one oven cooking-mode icon: pizza mode (bottom heat, ring element and convection fan).

If a reference image is attached, keep its exact layout, proportions and part positions, and redraw it in the style described below.

FIXED OVEN TEMPLATE (identical in all 9 cooking-mode icons: same size, position, proportions, camera and light; only the state of the parts changes):
- FRAME: an oven cavity seen exactly from the front, drawn as one rounded square. Its outer width and height are 76% of the image, the corner radius is 23% of the frame's own width, and the frame is a smooth rounded tube, 4.5% of the image width thick, in satin warm-white ceramic #EEF1F5. The inside of the frame is pure black #000000: no back wall, no racks, no food, no door, no handle, no buttons, no feet.
- TOP ELEMENT: one horizontal zigzag heating tube with 4 even peaks, 50% of the image width, centred, at 29% of the image height measured from the top.
- BOTTOM ELEMENT: the same zigzag tube, 50% of the image width, centred, at 72% of the image height.
- RING ELEMENT: one perfect circular tube exactly in the centre of the image, 27% of the image width in diameter.
- FAN: a small fan inside the ring element: 4 identical curved blades around a round hub, with a clear gap between the blades and the ring.
Never move, resize, add or remove parts, except where this prompt explicitly replaces or adds one.

STATE OF EACH PART IN THIS PICTURE (follow exactly):
- TOP ELEMENT: OFF (dark graphite, still visible)
- BOTTOM ELEMENT: ON (glowing orange)
- RING ELEMENT: ON (glowing orange)
- FAN: ON (bright light teal)

The bottom element and the ring glow with the same brightness, the fan is light teal, and the top element is the only unlit part. This is a technical mode icon, so do not draw a pizza.

ON / OFF APPEARANCE (for every part, unless its state above gives different values):
- A heating part that is ON is an emissive orange tube #FF8A3D with a bright amber core #FFC078 and a small, soft, controlled orange glow around it (glow radius at most 4% of the image width). It is about 3.5% of the image width thick and clearly the brightest thing in the picture.
- The fan when ON is bright light teal #5FD8CC with a very faint teal glow. Teal means moving air, so the fan is never orange.
- A part that is OFF is still visible but quiet: matte dark graphite #3A3F46, about 2.5% of the image width thick, with no glow, no highlights and no orange or teal on it. The fan keeps the same shape when it is OFF and is only dark graphite.

STYLE:
Premium, minimal 3D pictogram for the round display of a luxury built-in oven: smooth rounded tubes with a very shallow depth and satin surfaces. Precise, technical and elegant, and as easy to read as a symbol.

CAMERA AND LIGHTING:
Perfectly frontal orthographic view with no tilt, no rotation and no perspective. The frame and the elements are straight, centred and evenly aligned. Soft, even light from the upper left on the white frame and a thin clean highlight along its edge. The frame stays neutral white: only a barely visible trace of orange may touch its inner edge next to a lit part.

QUALITY:
Clean physically based render, razor-sharp edges, perfect anti-aliasing. It is shown at 184 x 184 px in the menu and at 58 x 58 px while cooking; at 58 px the user must still see at a glance which parts are lit.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 76% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; flames, fire, smoke, steam, air-flow lines, arrows (except an arrow tip this prompt explicitly asks for), food, oven racks, oven door, handles, knobs, more or fewer than 4 fan blades, lighting up any part listed as OFF, hiding any part listed as OFF; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-mode-grill"></a>

## ۱۱. گریل

<img src="current/png/mode_grill.png" width="140" alt="mode_grill">

- **نام فایل:** `mode_grill.png` (یا `mode_grill.jpg`)
- **محل نمایش:** فهرست حالت‌های پخت (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one oven cooking-mode icon: grill.

If a reference image is attached, keep its exact layout, proportions and part positions, and redraw it in the style described below.

FIXED OVEN TEMPLATE (identical in all 9 cooking-mode icons: same size, position, proportions, camera and light; only the state of the parts changes):
- FRAME: an oven cavity seen exactly from the front, drawn as one rounded square. Its outer width and height are 76% of the image, the corner radius is 23% of the frame's own width, and the frame is a smooth rounded tube, 4.5% of the image width thick, in satin warm-white ceramic #EEF1F5. The inside of the frame is pure black #000000: no back wall, no racks, no food, no door, no handle, no buttons, no feet.
- TOP ELEMENT: one horizontal zigzag heating tube with 4 even peaks, 50% of the image width, centred, at 29% of the image height measured from the top.
- BOTTOM ELEMENT: the same zigzag tube, 50% of the image width, centred, at 72% of the image height.
- RING ELEMENT: one perfect circular tube exactly in the centre of the image, 27% of the image width in diameter.
- FAN: a small fan inside the ring element: 4 identical curved blades around a round hub, with a clear gap between the blades and the ring.
Never move, resize, add or remove parts, except where this prompt explicitly replaces or adds one.

STATE OF EACH PART IN THIS PICTURE (follow exactly):
- GRILL (replaces the TOP ELEMENT): ON. Instead of the single top element there are two parallel zigzag tubes, both 50% of the image width and centred. The upper tube sits at 28% of the image height, is the thicker one (3.5% of the image width) and glows strong orange #FF8A3D. The lower tube sits just below it at 34% of the image height, is thinner (2% of the image width) and glows light amber #FFC078. Both follow the same zigzag and never merge. Together they look clearly more powerful than a single element
- BOTTOM ELEMENT: OFF (dark graphite, still visible)
- RING ELEMENT: OFF (dark graphite, still visible)
- FAN: OFF (dark graphite, still visible)

All the light comes from the double grill at the top. It must look clearly stronger than the single top element used in other icons of this set.

ON / OFF APPEARANCE (for every part, unless its state above gives different values):
- A heating part that is ON is an emissive orange tube #FF8A3D with a bright amber core #FFC078 and a small, soft, controlled orange glow around it (glow radius at most 4% of the image width). It is about 3.5% of the image width thick and clearly the brightest thing in the picture.
- The fan when ON is bright light teal #5FD8CC with a very faint teal glow. Teal means moving air, so the fan is never orange.
- A part that is OFF is still visible but quiet: matte dark graphite #3A3F46, about 2.5% of the image width thick, with no glow, no highlights and no orange or teal on it. The fan keeps the same shape when it is OFF and is only dark graphite.

STYLE:
Premium, minimal 3D pictogram for the round display of a luxury built-in oven: smooth rounded tubes with a very shallow depth and satin surfaces. Precise, technical and elegant, and as easy to read as a symbol.

CAMERA AND LIGHTING:
Perfectly frontal orthographic view with no tilt, no rotation and no perspective. The frame and the elements are straight, centred and evenly aligned. Soft, even light from the upper left on the white frame and a thin clean highlight along its edge. The frame stays neutral white: only a barely visible trace of orange may touch its inner edge next to a lit part.

QUALITY:
Clean physically based render, razor-sharp edges, perfect anti-aliasing. It is shown at 184 x 184 px in the menu and at 58 x 58 px while cooking; at 58 px the user must still see at a glance which parts are lit.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 76% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; flames, fire, smoke, steam, air-flow lines, arrows (except an arrow tip this prompt explicitly asks for), food, oven racks, oven door, handles, knobs, more or fewer than 4 fan blades, lighting up any part listed as OFF, hiding any part listed as OFF; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-mode-grillfan"></a>

## ۱۲. گریل با فن

<img src="current/png/mode_grillfan.png" width="140" alt="mode_grillfan">

- **نام فایل:** `mode_grillfan.png` (یا `mode_grillfan.jpg`)
- **محل نمایش:** فهرست حالت‌های پخت (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one oven cooking-mode icon: fan grill (grill with convection fan).

If a reference image is attached, keep its exact layout, proportions and part positions, and redraw it in the style described below.

FIXED OVEN TEMPLATE (identical in all 9 cooking-mode icons: same size, position, proportions, camera and light; only the state of the parts changes):
- FRAME: an oven cavity seen exactly from the front, drawn as one rounded square. Its outer width and height are 76% of the image, the corner radius is 23% of the frame's own width, and the frame is a smooth rounded tube, 4.5% of the image width thick, in satin warm-white ceramic #EEF1F5. The inside of the frame is pure black #000000: no back wall, no racks, no food, no door, no handle, no buttons, no feet.
- TOP ELEMENT: one horizontal zigzag heating tube with 4 even peaks, 50% of the image width, centred, at 29% of the image height measured from the top.
- BOTTOM ELEMENT: the same zigzag tube, 50% of the image width, centred, at 72% of the image height.
- RING ELEMENT: one perfect circular tube exactly in the centre of the image, 27% of the image width in diameter.
- FAN: a small fan inside the ring element: 4 identical curved blades around a round hub, with a clear gap between the blades and the ring.
Never move, resize, add or remove parts, except where this prompt explicitly replaces or adds one.

STATE OF EACH PART IN THIS PICTURE (follow exactly):
- GRILL (replaces the TOP ELEMENT): ON. Instead of the single top element there are two parallel zigzag tubes, both 50% of the image width and centred. The upper tube sits at 28% of the image height, is the thicker one (3.5% of the image width) and glows strong orange #FF8A3D. The lower tube sits just below it at 34% of the image height, is thinner (2% of the image width) and glows light amber #FFC078. Both follow the same zigzag and never merge. Together they look clearly more powerful than a single element
- BOTTOM ELEMENT: OFF (dark graphite, still visible)
- RING ELEMENT: OFF (dark graphite, still visible)
- FAN: ON (bright light teal)

The double orange grill glows at the top and the light-teal fan is lit in the centre. The ring around the fan stays dark graphite: the fan moves air, but the ring does not heat.

ON / OFF APPEARANCE (for every part, unless its state above gives different values):
- A heating part that is ON is an emissive orange tube #FF8A3D with a bright amber core #FFC078 and a small, soft, controlled orange glow around it (glow radius at most 4% of the image width). It is about 3.5% of the image width thick and clearly the brightest thing in the picture.
- The fan when ON is bright light teal #5FD8CC with a very faint teal glow. Teal means moving air, so the fan is never orange.
- A part that is OFF is still visible but quiet: matte dark graphite #3A3F46, about 2.5% of the image width thick, with no glow, no highlights and no orange or teal on it. The fan keeps the same shape when it is OFF and is only dark graphite.

STYLE:
Premium, minimal 3D pictogram for the round display of a luxury built-in oven: smooth rounded tubes with a very shallow depth and satin surfaces. Precise, technical and elegant, and as easy to read as a symbol.

CAMERA AND LIGHTING:
Perfectly frontal orthographic view with no tilt, no rotation and no perspective. The frame and the elements are straight, centred and evenly aligned. Soft, even light from the upper left on the white frame and a thin clean highlight along its edge. The frame stays neutral white: only a barely visible trace of orange may touch its inner edge next to a lit part.

QUALITY:
Clean physically based render, razor-sharp edges, perfect anti-aliasing. It is shown at 184 x 184 px in the menu and at 58 x 58 px while cooking; at 58 px the user must still see at a glance which parts are lit.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 76% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; flames, fire, smoke, steam, air-flow lines, arrows (except an arrow tip this prompt explicitly asks for), food, oven racks, oven door, handles, knobs, more or fewer than 4 fan blades, lighting up any part listed as OFF, hiding any part listed as OFF; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-mode-spit"></a>

## ۱۳. سیخ گردان (گریل + سیخ)

<img src="current/png/mode_spit.png" width="140" alt="mode_spit">

- **نام فایل:** `mode_spit.png` (یا `mode_spit.jpg`)
- **محل نمایش:** فهرست حالت‌های پخت (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one oven cooking-mode icon: rotisserie (grill with rotating spit).

If a reference image is attached, keep its exact layout, proportions and part positions, and redraw it in the style described below.

FIXED OVEN TEMPLATE (identical in all 9 cooking-mode icons: same size, position, proportions, camera and light; only the state of the parts changes):
- FRAME: an oven cavity seen exactly from the front, drawn as one rounded square. Its outer width and height are 76% of the image, the corner radius is 23% of the frame's own width, and the frame is a smooth rounded tube, 4.5% of the image width thick, in satin warm-white ceramic #EEF1F5. The inside of the frame is pure black #000000: no back wall, no racks, no food, no door, no handle, no buttons, no feet.
- TOP ELEMENT: one horizontal zigzag heating tube with 4 even peaks, 50% of the image width, centred, at 29% of the image height measured from the top.
- BOTTOM ELEMENT: the same zigzag tube, 50% of the image width, centred, at 72% of the image height.
- RING ELEMENT: one perfect circular tube exactly in the centre of the image, 27% of the image width in diameter.
- FAN: a small fan inside the ring element: 4 identical curved blades around a round hub, with a clear gap between the blades and the ring.
Never move, resize, add or remove parts, except where this prompt explicitly replaces or adds one.

STATE OF EACH PART IN THIS PICTURE (follow exactly):
- GRILL (replaces the TOP ELEMENT): ON. Instead of the single top element there are two parallel zigzag tubes, both 50% of the image width and centred. The upper tube sits at 28% of the image height, is the thicker one (3.5% of the image width) and glows strong orange #FF8A3D. The lower tube sits just below it at 34% of the image height, is thinner (2% of the image width) and glows light amber #FFC078. Both follow the same zigzag and never merge. Together they look clearly more powerful than a single element
- BOTTOM ELEMENT: OFF (dark graphite, still visible)
- RING ELEMENT: OFF (dark graphite, still visible)
- FAN: OFF (dark graphite, still visible)
- ROTISSERIE SPIT (extra part, only in this icon): ON, as described below

ROTISSERIE SPIT:
One straight, perfectly horizontal rod with rounded ends, in light amber #FFC078, 2.5% of the image width thick and 58% of the image width long. It is centred at 50% of the image height and passes in front of the ring and the fan. Near its right end, one simple arrow tip made of two short lines points to the right. The spit has a very faint warm glow and is clearly less bright than the grill. There is no meat, no chicken, no fork prongs and no curved arrow. The unlit graphite ring and fan stay visible behind the rod.

ON / OFF APPEARANCE (for every part, unless its state above gives different values):
- A heating part that is ON is an emissive orange tube #FF8A3D with a bright amber core #FFC078 and a small, soft, controlled orange glow around it (glow radius at most 4% of the image width). It is about 3.5% of the image width thick and clearly the brightest thing in the picture.
- The fan when ON is bright light teal #5FD8CC with a very faint teal glow. Teal means moving air, so the fan is never orange.
- A part that is OFF is still visible but quiet: matte dark graphite #3A3F46, about 2.5% of the image width thick, with no glow, no highlights and no orange or teal on it. The fan keeps the same shape when it is OFF and is only dark graphite.

STYLE:
Premium, minimal 3D pictogram for the round display of a luxury built-in oven: smooth rounded tubes with a very shallow depth and satin surfaces. Precise, technical and elegant, and as easy to read as a symbol.

CAMERA AND LIGHTING:
Perfectly frontal orthographic view with no tilt, no rotation and no perspective. The frame and the elements are straight, centred and evenly aligned. Soft, even light from the upper left on the white frame and a thin clean highlight along its edge. The frame stays neutral white: only a barely visible trace of orange may touch its inner edge next to a lit part.

QUALITY:
Clean physically based render, razor-sharp edges, perfect anti-aliasing. It is shown at 184 x 184 px in the menu and at 58 x 58 px while cooking; at 58 px the user must still see at a glance which parts are lit.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 76% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; flames, fire, smoke, steam, air-flow lines, arrows (except an arrow tip this prompt explicitly asks for), food, oven racks, oven door, handles, knobs, more or fewer than 4 fan blades, lighting up any part listed as OFF, hiding any part listed as OFF; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-mode-bottom"></a>

## ۱۴. المنت پایین

<img src="current/png/mode_bottom.png" width="140" alt="mode_bottom">

- **نام فایل:** `mode_bottom.png` (یا `mode_bottom.jpg`)
- **محل نمایش:** فهرست حالت‌های پخت (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one oven cooking-mode icon: bottom heat only.

If a reference image is attached, keep its exact layout, proportions and part positions, and redraw it in the style described below.

FIXED OVEN TEMPLATE (identical in all 9 cooking-mode icons: same size, position, proportions, camera and light; only the state of the parts changes):
- FRAME: an oven cavity seen exactly from the front, drawn as one rounded square. Its outer width and height are 76% of the image, the corner radius is 23% of the frame's own width, and the frame is a smooth rounded tube, 4.5% of the image width thick, in satin warm-white ceramic #EEF1F5. The inside of the frame is pure black #000000: no back wall, no racks, no food, no door, no handle, no buttons, no feet.
- TOP ELEMENT: one horizontal zigzag heating tube with 4 even peaks, 50% of the image width, centred, at 29% of the image height measured from the top.
- BOTTOM ELEMENT: the same zigzag tube, 50% of the image width, centred, at 72% of the image height.
- RING ELEMENT: one perfect circular tube exactly in the centre of the image, 27% of the image width in diameter.
- FAN: a small fan inside the ring element: 4 identical curved blades around a round hub, with a clear gap between the blades and the ring.
Never move, resize, add or remove parts, except where this prompt explicitly replaces or adds one.

STATE OF EACH PART IN THIS PICTURE (follow exactly):
- TOP ELEMENT: OFF (dark graphite, still visible)
- BOTTOM ELEMENT: ON (glowing orange)
- RING ELEMENT: OFF (dark graphite, still visible)
- FAN: OFF (dark graphite, still visible)

Only the bottom element is lit. Nothing in the upper half of the oven is lit.

ON / OFF APPEARANCE (for every part, unless its state above gives different values):
- A heating part that is ON is an emissive orange tube #FF8A3D with a bright amber core #FFC078 and a small, soft, controlled orange glow around it (glow radius at most 4% of the image width). It is about 3.5% of the image width thick and clearly the brightest thing in the picture.
- The fan when ON is bright light teal #5FD8CC with a very faint teal glow. Teal means moving air, so the fan is never orange.
- A part that is OFF is still visible but quiet: matte dark graphite #3A3F46, about 2.5% of the image width thick, with no glow, no highlights and no orange or teal on it. The fan keeps the same shape when it is OFF and is only dark graphite.

STYLE:
Premium, minimal 3D pictogram for the round display of a luxury built-in oven: smooth rounded tubes with a very shallow depth and satin surfaces. Precise, technical and elegant, and as easy to read as a symbol.

CAMERA AND LIGHTING:
Perfectly frontal orthographic view with no tilt, no rotation and no perspective. The frame and the elements are straight, centred and evenly aligned. Soft, even light from the upper left on the white frame and a thin clean highlight along its edge. The frame stays neutral white: only a barely visible trace of orange may touch its inner edge next to a lit part.

QUALITY:
Clean physically based render, razor-sharp edges, perfect anti-aliasing. It is shown at 184 x 184 px in the menu and at 58 x 58 px while cooking; at 58 px the user must still see at a glance which parts are lit.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 76% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; flames, fire, smoke, steam, air-flow lines, arrows (except an arrow tip this prompt explicitly asks for), food, oven racks, oven door, handles, knobs, more or fewer than 4 fan blades, lighting up any part listed as OFF, hiding any part listed as OFF; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-mode-top"></a>

## ۱۵. المنت بالا

<img src="current/png/mode_top.png" width="140" alt="mode_top">

- **نام فایل:** `mode_top.png` (یا `mode_top.jpg`)
- **محل نمایش:** فهرست حالت‌های پخت (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one oven cooking-mode icon: top heat only.

If a reference image is attached, keep its exact layout, proportions and part positions, and redraw it in the style described below.

FIXED OVEN TEMPLATE (identical in all 9 cooking-mode icons: same size, position, proportions, camera and light; only the state of the parts changes):
- FRAME: an oven cavity seen exactly from the front, drawn as one rounded square. Its outer width and height are 76% of the image, the corner radius is 23% of the frame's own width, and the frame is a smooth rounded tube, 4.5% of the image width thick, in satin warm-white ceramic #EEF1F5. The inside of the frame is pure black #000000: no back wall, no racks, no food, no door, no handle, no buttons, no feet.
- TOP ELEMENT: one horizontal zigzag heating tube with 4 even peaks, 50% of the image width, centred, at 29% of the image height measured from the top.
- BOTTOM ELEMENT: the same zigzag tube, 50% of the image width, centred, at 72% of the image height.
- RING ELEMENT: one perfect circular tube exactly in the centre of the image, 27% of the image width in diameter.
- FAN: a small fan inside the ring element: 4 identical curved blades around a round hub, with a clear gap between the blades and the ring.
Never move, resize, add or remove parts, except where this prompt explicitly replaces or adds one.

STATE OF EACH PART IN THIS PICTURE (follow exactly):
- TOP ELEMENT: ON (glowing orange)
- BOTTOM ELEMENT: OFF (dark graphite, still visible)
- RING ELEMENT: OFF (dark graphite, still visible)
- FAN: OFF (dark graphite, still visible)

Only the single top element is lit. It is one zigzag tube, not the double grill, so this icon must not be confused with the grill icons. Nothing in the lower half of the oven is lit.

ON / OFF APPEARANCE (for every part, unless its state above gives different values):
- A heating part that is ON is an emissive orange tube #FF8A3D with a bright amber core #FFC078 and a small, soft, controlled orange glow around it (glow radius at most 4% of the image width). It is about 3.5% of the image width thick and clearly the brightest thing in the picture.
- The fan when ON is bright light teal #5FD8CC with a very faint teal glow. Teal means moving air, so the fan is never orange.
- A part that is OFF is still visible but quiet: matte dark graphite #3A3F46, about 2.5% of the image width thick, with no glow, no highlights and no orange or teal on it. The fan keeps the same shape when it is OFF and is only dark graphite.

STYLE:
Premium, minimal 3D pictogram for the round display of a luxury built-in oven: smooth rounded tubes with a very shallow depth and satin surfaces. Precise, technical and elegant, and as easy to read as a symbol.

CAMERA AND LIGHTING:
Perfectly frontal orthographic view with no tilt, no rotation and no perspective. The frame and the elements are straight, centred and evenly aligned. Soft, even light from the upper left on the white frame and a thin clean highlight along its edge. The frame stays neutral white: only a barely visible trace of orange may touch its inner edge next to a lit part.

QUALITY:
Clean physically based render, razor-sharp edges, perfect anti-aliasing. It is shown at 184 x 184 px in the menu and at 58 x 58 px while cooking; at 58 px the user must still see at a glance which parts are lit.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 76% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; flames, fire, smoke, steam, air-flow lines, arrows (except an arrow tip this prompt explicitly asks for), food, oven racks, oven door, handles, knobs, more or fewer than 4 fan blades, lighting up any part listed as OFF, hiding any part listed as OFF; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-mode-defrost"></a>

## ۱۶. یخ‌زدایی (فقط فن)

<img src="current/png/mode_defrost.png" width="140" alt="mode_defrost">

- **نام فایل:** `mode_defrost.png` (یا `mode_defrost.jpg`)
- **محل نمایش:** فهرست حالت‌های پخت (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one oven cooking-mode icon: defrost (fan only, no heat).

If a reference image is attached, keep its exact layout, proportions and part positions, and redraw it in the style described below.

FIXED OVEN TEMPLATE (identical in all 9 cooking-mode icons: same size, position, proportions, camera and light; only the state of the parts changes):
- FRAME: an oven cavity seen exactly from the front, drawn as one rounded square. Its outer width and height are 76% of the image, the corner radius is 23% of the frame's own width, and the frame is a smooth rounded tube, 4.5% of the image width thick, in satin warm-white ceramic #EEF1F5. The inside of the frame is pure black #000000: no back wall, no racks, no food, no door, no handle, no buttons, no feet.
- TOP ELEMENT: one horizontal zigzag heating tube with 4 even peaks, 50% of the image width, centred, at 29% of the image height measured from the top.
- BOTTOM ELEMENT: the same zigzag tube, 50% of the image width, centred, at 72% of the image height.
- RING ELEMENT: one perfect circular tube exactly in the centre of the image, 27% of the image width in diameter.
- FAN: a small fan inside the ring element: 4 identical curved blades around a round hub, with a clear gap between the blades and the ring.
Never move, resize, add or remove parts, except where this prompt explicitly replaces or adds one.

STATE OF EACH PART IN THIS PICTURE (follow exactly):
- TOP ELEMENT: OFF (dark graphite, still visible)
- BOTTOM ELEMENT: OFF (dark graphite, still visible)
- RING ELEMENT: OFF (dark graphite, still visible)
- FAN: ON (bright light teal)

This is the only icon of the set without any orange. Only the light-teal fan is lit, giving a cool, calm feeling. There is no snowflake, no ice and no blue. Because nothing heats here, there is no orange trace on the frame.

ON / OFF APPEARANCE (for every part, unless its state above gives different values):
- A heating part that is ON is an emissive orange tube #FF8A3D with a bright amber core #FFC078 and a small, soft, controlled orange glow around it (glow radius at most 4% of the image width). It is about 3.5% of the image width thick and clearly the brightest thing in the picture.
- The fan when ON is bright light teal #5FD8CC with a very faint teal glow. Teal means moving air, so the fan is never orange.
- A part that is OFF is still visible but quiet: matte dark graphite #3A3F46, about 2.5% of the image width thick, with no glow, no highlights and no orange or teal on it. The fan keeps the same shape when it is OFF and is only dark graphite.

STYLE:
Premium, minimal 3D pictogram for the round display of a luxury built-in oven: smooth rounded tubes with a very shallow depth and satin surfaces. Precise, technical and elegant, and as easy to read as a symbol.

CAMERA AND LIGHTING:
Perfectly frontal orthographic view with no tilt, no rotation and no perspective. The frame and the elements are straight, centred and evenly aligned. Soft, even light from the upper left on the white frame and a thin clean highlight along its edge. The frame stays neutral white: only a barely visible trace of orange may touch its inner edge next to a lit part.

QUALITY:
Clean physically based render, razor-sharp edges, perfect anti-aliasing. It is shown at 184 x 184 px in the menu and at 58 x 58 px while cooking; at 58 px the user must still see at a glance which parts are lit.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 76% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; flames, fire, smoke, steam, air-flow lines, arrows (except an arrow tip this prompt explicitly asks for), food, oven racks, oven door, handles, knobs, more or fewer than 4 fan blades, lighting up any part listed as OFF, hiding any part listed as OFF; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

---

# غذاها (دستور پخت)

عکس واقعی و اشتهابرانگیز غذا. همه با یک نور و یک حال‌وهوا، مثل کار یک عکاس.

<a id="p-rec-pizza"></a>

## ۱۷. پیتزا

<img src="current/png/rec_pizza.png" width="140" alt="rec_pizza">

- **نام فایل:** `rec_pizza.png` (یا `rec_pizza.jpg`)
- **محل نمایش:** دستور پخت (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one ultra-realistic studio food photograph: a whole freshly baked pizza.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One whole, perfectly round pizza straight out of a very hot oven.
- Crust: an even, puffy, golden-brown edge with a few small, natural dark blisters. It is crisp and airy.
- Base: a thin layer of rich red tomato sauce, visible at the inner edge of the crust, under creamy melted mozzarella with soft golden-brown spots.
- Topping: about 9 large round slices of beef pepperoni, slightly curled and glossy at the edges, spread evenly, plus exactly 5 fresh bright-green basil leaves.
- The pizza is whole and uncut, and the toppings are clearly separated.
Colours: warm gold, deep red, creamy white and fresh green.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All recipe pictures look like one photo series by the same photographer.

CAMERA:
Exact top-down view (90 degrees, flat lay), 90 mm macro lens, food perfectly centred and parallel to the camera. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture (crumbs, crust, juices, herbs), crisp clean edge between the food and the black. It is shown at 184 x 184 px in the menu and only 58 x 58 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the cooked food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, raw-looking or badly burnt food, crumbs or herbs scattered around the food; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-cake"></a>

## ۱۸. کیک

<img src="current/png/rec_cake.png" width="140" alt="rec_cake">

- **نام فایل:** `rec_cake.png` (یا `rec_cake.jpg`)
- **محل نمایش:** دستور پخت (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one ultra-realistic studio food photograph: a small chocolate layer cake with cream and a cherry.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One small, tall, round chocolate layer cake with one clean wedge removed at the front, so its layers are clearly visible.
- Sponge: exactly three thick layers of moist milk-chocolate-brown sponge with a fine, airy crumb. They are medium brown, not black, so they separate clearly from the background.
- Filling: exactly two even, thick layers of pale vanilla cream, one between each pair of sponge layers.
- Top: a smooth layer of fluffy ivory whipped cream that flows over the edge in a few soft, rounded drips.
- Outside: a thin, semi-naked coat of cream through which the brown sponge shows slightly.
- Decoration: exactly one large, glossy, deep-red cherry with a natural green stem. It sits on the cream near the centre of the top, just behind the tip of the cut.
The removed wedge is not shown anywhere.
Colours: warm chocolate brown, ivory and one strong red accent.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All recipe pictures look like one photo series by the same photographer.

CAMERA:
Three-quarter view from the front, about 20 degrees above the food, 90 mm lens, natural proportions without wide-angle distortion. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture (crumbs, crust, juices, herbs), crisp clean edge between the food and the black. It is shown at 184 x 184 px in the menu and only 58 x 58 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the cooked food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, raw-looking or badly burnt food, crumbs or herbs scattered around the food; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-chicken"></a>

## ۱۹. مرغ بریان

<img src="current/png/rec_chicken.png" width="140" alt="rec_chicken">

- **نام فایل:** `rec_chicken.png` (یا `rec_chicken.jpg`)
- **محل نمایش:** دستور پخت (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one ultra-realistic studio food photograph: a whole roast chicken.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One whole roast chicken, breast side up, plump and neatly trussed, turned slightly so the breast, one wing and both drumsticks are easy to recognise.
- Skin: crisp, evenly roasted, deep golden-amber, with slightly darker brown on the highest points, a fine crackled texture and a light glossy layer of butter and juices. It is never black or burnt.
- Legs: the drumsticks are tied together at the ends with one thin piece of natural kitchen string, and the clean pale bone tips are visible. The wings are tucked close to the body. The head and the feet are removed.
- Seasoning: a little coarse black pepper and fine thyme leaves on the skin, plus exactly one small sprig of fresh rosemary resting on the breast.
Colours: rich gold, amber and caramel brown with one small green accent.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All recipe pictures look like one photo series by the same photographer.

CAMERA:
Three-quarter view from the front, about 25 degrees above the food, 90 mm lens, natural proportions without wide-angle distortion. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture (crumbs, crust, juices, herbs), crisp clean edge between the food and the black. It is shown at 184 x 184 px in the menu and only 58 x 58 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the cooked food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, raw-looking or badly burnt food, crumbs or herbs scattered around the food; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-bread"></a>

## ۲۰. نان

<img src="current/png/rec_bread.png" width="140" alt="rec_bread">

- **نام فایل:** `rec_bread.png` (یا `rec_bread.jpg`)
- **محل نمایش:** دستور پخت (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one ultra-realistic studio food photograph: a rustic artisan loaf of bread.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One whole, oval, rustic artisan loaf (bâtard), well risen with a high domed top, placed horizontally and turned only slightly.
- Crust: thick, crackly and golden-brown to light chestnut, with fine natural blisters.
- Scoring: exactly three parallel diagonal cuts across the top. They have opened widely during baking and show paler, cream-gold, textured bread inside, each with one crisp raised edge (an "ear").
- Flour: a light, natural dusting of white flour on the crust between the cuts, thin enough to leave the golden colour clearly visible.
The loaf is whole and unsliced, with no wheat stalks and no other bread beside it.
Colours: gold, honey, chestnut and cream.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All recipe pictures look like one photo series by the same photographer.

CAMERA:
Three-quarter view from the front, about 30 degrees above the food, 90 mm lens, natural proportions without wide-angle distortion. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture (crumbs, crust, juices, herbs), crisp clean edge between the food and the black. It is shown at 184 x 184 px in the menu and only 58 x 58 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the cooked food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, raw-looking or badly burnt food, crumbs or herbs scattered around the food; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-cookie"></a>

## ۲۱. کوکی

<img src="current/png/rec_cookie.png" width="140" alt="rec_cookie">

- **نام فایل:** `rec_cookie.png` (یا `rec_cookie.jpg`)
- **محل نمایش:** دستور پخت (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one ultra-realistic studio food photograph: a single large chocolate chip cookie.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One single, large, thick, nearly round chocolate chip cookie, freshly baked.
- Dough: warm golden-brown at the crisp edge, fading to a slightly paler, soft and chewy centre. It has natural fine cracks, gentle ripples and a slightly uneven handmade outline.
- Chocolate: about 8 large, irregular chunks of chocolate spread evenly over the surface. They are partly melted and slightly glossy, with soft highlights that keep the chocolate clearly brown and not black.
- Finish: a few tiny flakes of sea salt on the chocolate.
The cookie is whole, with no bite taken out, no stack and no milk.
Colours: golden caramel and warm chocolate brown.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All recipe pictures look like one photo series by the same photographer.

CAMERA:
Exact top-down view (90 degrees, flat lay), 90 mm macro lens, food perfectly centred and parallel to the camera. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture (crumbs, crust, juices, herbs), crisp clean edge between the food and the black. It is shown at 184 x 184 px in the menu and only 58 x 58 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the cooked food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, raw-looking or badly burnt food, crumbs or herbs scattered around the food; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-fish"></a>

## ۲۲. ماهی

<img src="current/png/rec_fish.png" width="140" alt="rec_fish">

- **نام فایل:** `rec_fish.png` (یا `rec_fish.jpg`)
- **محل نمایش:** دستور پخت (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one ultra-realistic studio food photograph: a whole oven-roasted fish with lemon.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One whole oven-roasted fish (sea bream), cleaned and complete with head and tail, lying flat on its side in full side profile. The head points left, the tail points right, and the body runs horizontally across the centre.
- Skin: crisp, silver with a warm golden-brown roasted tone, natural scale texture and a light olive-oil sheen. The side of the fish is bright and well lit, never dark.
- Cuts: exactly three clean, parallel diagonal cuts in the side, slightly opened to show moist, flaky white flesh. All three cuts stay fully visible.
- Garnish: exactly two thin, juicy lemon slices with lightly browned edges. They overlap just behind the head, on the body, with one small sprig of fresh green dill. The garnish stays inside the outline of the fish and does not cover the cuts or the eye.
- Head: natural and clean, with a small opaque white cooked eye and a closed mouth. It must look appetising and not scary.
Colours: silver, gold, white, lemon yellow and fresh green.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All recipe pictures look like one photo series by the same photographer.

CAMERA:
Exact top-down view (90 degrees, flat lay), 90 mm macro lens. Because the fish lies on its side, its full side profile faces the camera. The body is straight, horizontal and perfectly centred. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture (crumbs, crust, juices, herbs), crisp clean edge between the food and the black. It is shown at 184 x 184 px in the menu and only 58 x 58 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 88% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the cooked food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, raw-looking or badly burnt food, crumbs or herbs scattered around the food; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-lasagna"></a>

## ۲۳. لازانیا

<img src="current/png/rec_lasagna.png" width="140" alt="rec_lasagna">

- **نام فایل:** `rec_lasagna.png` (یا `rec_lasagna.jpg`)
- **محل نمایش:** دستور پخت (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one ultra-realistic studio food photograph: a thick square portion of lasagna.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One thick, tall, neatly cut square portion of beef lasagna, turned so that one corner points towards the camera. Two cut sides are fully visible.
- Layers: exactly five stacked, slightly wavy pasta sheets in pale yellow. Between them are thick layers of rich red-brown beef and tomato sauce and thin layers of creamy white béchamel. Every layer can be seen clearly on both cut sides.
- Top: melted, bubbly cheese, golden with a few small toasted-brown spots. A little melted cheese runs slightly down the cut sides without hiding the layers.
- Garnish: exactly one small fresh basil sprig in the centre of the top.
The portion holds its shape, with no puddle of sauce around it and no baking dish.
Colours: golden yellow, tomato red, creamy white and one green accent.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All recipe pictures look like one photo series by the same photographer.

CAMERA:
Three-quarter view from the front, about 25 degrees above the food, 90 mm lens, natural proportions without wide-angle distortion. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture (crumbs, crust, juices, herbs), crisp clean edge between the food and the black. It is shown at 184 x 184 px in the menu and only 58 x 58 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the cooked food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, raw-looking or badly burnt food, crumbs or herbs scattered around the food; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-rec-veg"></a>

## ۲۴. سبزیجات کبابی

<img src="current/png/rec_veg.png" width="140" alt="rec_veg">

- **نام فایل:** `rec_veg.png` (یا `rec_veg.jpg`)
- **محل نمایش:** دستور پخت (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one ultra-realistic studio food photograph: a compact arrangement of roasted vegetables.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One compact, neat, roughly round arrangement of large oven-roasted vegetables that touch or overlap. They form one single group with a clean outline, which counts as the one subject.
- Exactly these pieces: two whole slim orange carrots with short green stems, lying diagonally; two large bright-green broccoli florets; two thick wedges of red bell pepper; two thick round slices of courgette (zucchini) with green skin; and three small red cherry tomatoes with slightly wrinkled skin.
- Roasting: lightly caramelised golden-brown edges and a few fine grill marks on the courgette and pepper. The vegetables stay fresh, juicy and vivid, never black or dried out.
- Finish: a light olive-oil sheen, a few coarse salt flakes and a few thyme leaves, all on the vegetables.
The dark green parts are well lit, so their outlines stay clear on black.
Colours: vivid orange, fresh green and bright red with golden roasted edges.

STYLE:
Ultra-realistic, high-end studio food photograph for the recipe menu of a luxury built-in oven. It must look like a real photograph of freshly cooked food, not an illustration, not plastic and not CGI. Elegant, clean and very appetising, with a simple silhouette that is easy to recognise. All recipe pictures look like one photo series by the same photographer.

CAMERA:
Three-quarter view from the front, about 50 degrees above the food, 90 mm lens, natural proportions without wide-angle distortion. Focus-stacked so the whole dish is sharp from front to back (no blurred areas).

LIGHTING:
Large warm softbox from the upper left and slightly behind (about 10 o'clock, 4500 K) to reveal texture and gentle sheen, a soft frontal fill so no side of the food sinks into black, and a thin rim light from the right so the whole outline separates clearly from the background. Balanced exposure: no burnt-out highlights and no crushed dark areas on the food. Rich, natural, slightly warm colours.

QUALITY:
Commercial food photography, medium-format camera look, real micro-texture (crumbs, crust, juices, herbs), crisp clean edge between the food and the black. It is shown at 184 x 184 px in the menu and only 58 x 58 px while cooking, so the main shape and the large elements must stay clear at that size.

ISOLATION:
The food stands alone, as if cut out and floating on pure black. There is no plate, board, tray, napkin, cutlery, loose ingredient or visible surface. Do not show steam, because it would make the background grey.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals (the cooked food itself is fine); extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; cartoon or illustration style, plastic or waxy surfaces, oversaturated neon colours, raw-looking or badly burnt food, crumbs or herbs scattered around the food; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

---

# کاربردی

برنامه‌های کاربردی. همان سبک سه‌بعدی منوی خانه.

<a id="p-pr-defrost"></a>

## ۲۵. یخ‌زدایی

<img src="current/png/pr_defrost.png" width="140" alt="pr_defrost">

- **نام فایل:** `pr_defrost.png` (یا `pr_defrost.jpg`)
- **محل نمایش:** منوی کاربردی (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one premium 3D interface icon: a snowflake with a melting water drop, meaning "defrost".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One bold snowflake that has just started to melt, seen from the front. The snowflake and its drop together form the one subject.
- Snowflake: exactly six identical thick arms at 60-degree steps, with one arm pointing straight up and one straight down. Each arm has exactly one pair of short side branches that form a wide V pointing outwards, near the outer end. All ends are fully rounded, and the six arms join in a smooth, chunky centre.
- Material: smooth frosted ice instead of white ceramic. It is light ice-blue #8FDCFF with almost white #E6F8FF highlights and slightly deeper blue #5DBDEB on the shaded sides. It is solid and clearly visible, not transparent glass.
- Melting: exactly one smooth, rounded water drop in light teal #5FD8CC hangs just below the tip of the bottom arm, separated by a small black gap. The drop is about 11% of the image height. The snowflake and the drop are centred together as one group.
No frost particles, no falling snow, no puddle and no icicles.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at 184 x 184 px in the menu, and at 58 x 58 px while cooking on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; thin crystal details, transparent glass, sparkles, snow particles, orange or yellow colours, more or fewer than six arms; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-pr-keepwarm"></a>

## ۲۶. گرم نگه‌داشتن

<img src="current/png/pr_keepwarm.png" width="140" alt="pr_keepwarm">

- **نام فایل:** `pr_keepwarm.png` (یا `pr_keepwarm.jpg`)
- **محل نمایش:** منوی کاربردی (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one premium 3D interface icon: a warm bowl with rising heat, meaning "keep warm".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One shallow serving bowl on a warming plate with three heat waves rising above it, seen from the front and left-right balanced. All parts together form the one subject.
- Bowl: wide, shallow and smoothly curved in thick white ceramic, with a rounded rim slightly wider than the body. Its contents are not visible.
- Warming plate: below the bowl, one thick horizontal teal enamel bar with rounded ends. It is slightly wider than the bowl and separated from it by a small black gap. The bowl and the bar together take up the lower half of the icon.
- Heat: exactly three identical, vertical, gentle S-shaped waves above the bowl, evenly spaced, with the same height and shape. They are thick, smooth, solid tubes with rounded ends that glow orange #FF8A3D with an amber core #FFC078 and have a small, soft glow, at most 4% of the image width wide. There is a clear black gap between the waves and the rim.
The waves are solid sculpted shapes, not real steam, smoke or flames.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at 184 x 184 px in the menu, and at 58 x 58 px while cooking on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; realistic steam or smoke, flames, visible food, cutlery, lids, thin lines, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-pr-dough"></a>

## ۲۷. ورآوردن خمیر

<img src="current/png/pr_dough.png" width="140" alt="pr_dough">

- **نام فایل:** `pr_dough.png` (یا `pr_dough.jpg`)
- **محل نمایش:** منوی کاربردی (۲۴۴ پیکسل)، خلاصه (۱۰۶)، حین پخت (۹۶)

```text
Create one premium 3D interface icon: dough rising in a bowl, meaning "dough proofing".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One mixing bowl with a large ball of risen dough swelling over its rim, seen from the front.
- Bowl: deep, round and simple in thick satin white ceramic, with a chunky rounded rim and a small flat foot. One single horizontal teal enamel stripe, at least 5% of the image width high, runs around the body about a third of the way down. The bowl takes up the lower 55% of the icon.
- Dough: one large, soft, smooth, perfectly puffy dome that rises high above the rim and is almost as wide as the bowl opening. Its colour is warm cream #F6DFB8, shading to soft amber #FFC078 near the rim. The surface is matte, soft and slightly elastic. One short, shallow, curved fold near the upper left makes it read as dough and not as ice cream or an egg.
The dough has not been baked: no brown crust, no cuts and no seeds. There is also no flour dust, no spoon, no cloth and no arrows.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at 184 x 184 px in the menu, and at 58 x 58 px while cooking on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; baked bread, brown crust, flour clouds, utensils, thin lines, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-pr-saved"></a>

## ۲۸. برنامه‌های من

<img src="current/png/pr_saved.png" width="140" alt="pr_saved">

- **نام فایل:** `pr_saved.png` (یا `pr_saved.jpg`)
- **محل نمایش:** منوی کاربردی، ۲۴۴ پیکسل

```text
Create one premium 3D interface icon: a star, meaning "my saved programs".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One classic five-pointed star seen from the front, left-right symmetrical, with one point facing straight up.
- Shape: slightly plump and friendly proportions, with all outer tips and inner corners clearly rounded. The inner radius is about half the outer radius.
- Construction: a solid, thick, softly pillowed star in polished teal enamel #0FA99C with lighter teal #5FD8CC highlights, set into a thick outer rim of satin white ceramic that follows the same star shape. The rim is equally wide all around, about 6% of the image width, and a fine dark line separates it from the teal.
- Highlight: one broad, soft highlight on the upper-left part of the teal surface.
Only one star: no small stars, sparkles, ribbon, medal or face.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at about 184 x 184 px on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; gold or yellow colour, sparkles, extra stars, sharp needle-like tips, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

---

# حین پخت و پایان پخت

آیکون‌های منوی حین پخت، صفحه‌ی توقف و پایان پخت.

<a id="p-ic-temp"></a>

## ۲۹. دما

<img src="current/png/ic_temp.png" width="140" alt="ic_temp">

- **نام فایل:** `ic_temp.png` (یا `ic_temp.jpg`)
- **محل نمایش:** حین پخت «تغییر دما» (۲۴۴ پیکسل) و ردیف «اول پیش‌گرم شود» (۲۸)

```text
Create one premium 3D interface icon: a thermometer, meaning "temperature".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One simple, upright, chunky thermometer seen from the front and left-right symmetrical.
- Body: one thick, smooth outline in white ceramic, forming a wide vertical tube with a round top that flows into a large round bulb at the bottom. The outline is about 6% of the image width thick. The bulb is about 1.6 times as wide as the tube. The inside is pure black.
- Heat column: inside, one solid round ball in the centre of the bulb connects to one thick vertical bar that rises to about 65% of the tube height and has a rounded top. Both glow orange #FF8A3D with an amber core #FFC078 and a very small, soft glow that stays inside the thermometer. A clean black gap separates the heat column from the white outline on all sides.
No scale marks, no numbers, no degree sign, no sun and no flames. The thermometer is wide and sturdy, not slim.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at 184 x 184 px in one menu and only 28 x 28 px in a list on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 80% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; scale marks, glass reflections, thin tubes, silver mercury, flames, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-ic-time"></a>

## ۳۰. زمان پخت

<img src="current/png/ic_time.png" width="140" alt="ic_time">

- **نام فایل:** `ic_time.png` (یا `ic_time.jpg`)
- **محل نمایش:** حین پخت «تغییر زمان»، ۲۴۴ پیکسل

```text
Create one premium 3D interface icon: a stopwatch, meaning "cooking time".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One simple, chunky stopwatch seen from the front, standing upright.
- Case: one thick, perfectly round ring of satin white ceramic, about 7% of the image width thick. Its inside is pure black and empty.
- Crown: exactly centred on top, one short, thick neck with one wider horizontal push-button bar with rounded ends, both in white ceramic.
- Side button: at about 1:30 on the case (the upper right), one smaller, short, thick, rounded white button that points diagonally outwards.
- Hand: one thick, solid teal enamel hand with rounded ends. It starts at the exact centre of the case and points straight up to about 60% of the inner radius. A round teal hub of the same material sits in the centre and is slightly wider than the hand.
No numbers, no tick marks, no second hand, no glass reflections and no strap.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at about 184 x 184 px on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; dial marks, several hands, wrist straps, glass glare, thin lines, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-ic-stop"></a>

## ۳۱. توقف پخت

<img src="current/png/ic_stop.png" width="140" alt="ic_stop">

- **نام فایل:** `ic_stop.png` (یا `ic_stop.jpg`)
- **محل نمایش:** حین پخت «توقف پخت»، ۲۴۴ پیکسل

```text
Create one premium 3D interface icon: a stop symbol, meaning "stop cooking".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
A round stop button seen from the front. It uses satin coral-red enamel instead of white ceramic: #FF6B5B, with lighter coral #FF9A8E highlights and slightly deeper red #D94A3C on the shaded sides.
- Ring: one perfect circle made of a thick, smooth, rounded coral-red tube, about 7% of the image width thick. Its inside is pure black.
- Stop square: in the exact centre, one solid, chunky, gently pillowed coral-red square with strongly rounded corners (about 20% of its width). Its width is about 38% of the outer diameter of the ring.
A wide black gap separates the square from the ring. Coral-red is the only colour, with no white parts and no teal. The enamel is smooth and does not glow. It should feel clear and serious, but not alarming.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at about 184 x 184 px on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; octagonal road-sign shape, hand symbols, glow, heat effects, thin lines, dark red that disappears on black; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-warn"></a>

## ۳۲. هشدار

<img src="current/png/warn.png" width="140" alt="warn">

- **نام فایل:** `warn.png` (یا `warn.jpg`)
- **محل نمایش:** صفحه‌ی «پخت متوقف شود؟»، ۱۱۶ پیکسل

```text
Create one premium 3D interface icon: a warning triangle with an exclamation mark.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One warning triangle seen from the front, left-right symmetrical, with one corner pointing straight up. It uses satin coral-red enamel instead of white ceramic: #FF6B5B, with lighter coral #FF9A8E highlights and slightly deeper red #D94A3C on the shaded sides.
- Triangle: an open, equilateral frame made of one thick, smooth, rounded coral-red tube, about 8% of the image width thick, with strongly rounded corners. Its inside is pure black.
- Exclamation mark: in the optical centre of the triangle, one thick vertical coral-red bar with fully rounded ends and, below it, one separate round dot that is slightly wider than the bar. There is a clear gap between the bar and the dot, and a wide gap between the mark and the frame.
The exclamation mark is a required graphic part of the icon and does not count as text. Coral-red is the only colour, with no white parts, no yellow and no teal, and nothing glows.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at only 70 x 70 px on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; yellow or black road-sign colours, glow, scratches, thin lines, a second exclamation mark; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-ic-plus"></a>

## ۳۳. ۵ دقیقه بیشتر

<img src="current/png/ic_plus.png" width="140" alt="ic_plus">

- **نام فایل:** `ic_plus.png` (یا `ic_plus.jpg`)
- **محل نمایش:** پایان پخت، ۸۴ پیکسل

```text
Create one premium 3D interface icon: a plus sign inside a ring, meaning "add 5 more minutes".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
A round plus button seen from the front.
- Ring: one perfect circle made of a thick, smooth, rounded tube in satin white ceramic, about 7% of the image width thick. Its inside is pure black.
- Plus: in the exact centre, one chunky, solid plus sign in polished teal enamel #0FA99C with lighter teal #5FD8CC highlights. Both bars have the same length (about 48% of the outer ring diameter), the same thickness (about 9% of the image width) and fully rounded ends. The plus is one solid piece with a smooth joint in the middle and a gently pillowed surface.
A wide black gap separates the plus from the ring. There is no disc behind the plus, no clock and no number.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at about 184 x 184 px on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; clock hands, medical-cross look with square ends, thin lines, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-ic-save"></a>

## ۳۴. ذخیره در برنامه‌های من

<img src="current/png/ic_save.png" width="140" alt="ic_save">

- **نام فایل:** `ic_save.png` (یا `ic_save.jpg`)
- **محل نمایش:** پایان پخت، ۸۴ پیکسل

```text
Create one premium 3D interface icon: a bookmark, meaning "save to my programs".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One upright bookmark ribbon seen from the front and left-right symmetrical.
- Shape: a tall rectangle with strongly rounded top corners and a clear V-shaped notch cut upwards into the middle of its bottom edge, leaving two pointed tails with softly rounded tips. The width is about 60% of the height, and the notch depth is about 20% of the height.
- Construction: one thick, rounded outline in satin white ceramic, about 7% of the image width thick and equally wide all the way around, including along the notch. Its inside is pure black.
- Accent: inside, in the upper half, one short horizontal teal enamel bar with fully rounded ends, centred. It is about 45% of the inner width and as thick as the outline.
No book, no paper, no star, no heart, no floppy disk and no folds.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at about 184 x 184 px on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; books, paper texture, fabric folds, floppy disks, hearts, thin lines, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-ic-home"></a>

## ۳۵. بازگشت به خانه

<img src="current/png/ic_home.png" width="140" alt="ic_home">

- **نام فایل:** `ic_home.png` (یا `ic_home.jpg`)
- **محل نمایش:** پایان پخت، ۸۴ پیکسل

```text
Create one premium 3D interface icon: a house, meaning "back to the home screen".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One simple, friendly house seen from the front and left-right symmetrical.
- Roof: one thick, wide, upside-down V in satin white ceramic with rounded ends and a softly rounded peak. It extends slightly beyond the walls on both sides.
- Walls: below the roof, one thick, continuous U-shaped white ceramic outline forms the two side walls and the floor, with rounded lower corners. It joins the roof smoothly. The roof and the walls are about 7% of the image width thick everywhere, and the inside of the house is pure black.
- Door: one solid door in polished teal enamel with a rounded top stands on the floor line in the centre. It is about 26% of the house width and half the height of the walls, with clear black space on both sides and above it. It has no handle.
No chimney, windows, smoke, garden, path or trees.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at about 184 x 184 px on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; realistic architecture, windows, chimneys, bricks, landscapes, thin lines, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-chef"></a>

## ۳۶. سرپوش غذا (نوش جان!)

<img src="current/png/chef.png" width="140" alt="chef">

- **نام فایل:** `chef.png` (یا `chef.jpg`)
- **محل نمایش:** صفحه‌ی پایان پخت (نوش جان!)، ۱۹۴ پیکسل

```text
Create one premium 3D interface icon: a serving cloche with rising heat, meaning "your food is ready, enjoy".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One elegant restaurant serving cloche (dome cover) on a tray, seen from the front. The cloche, tray, heat waves and sparkles together form the one subject.
- Dome: a smooth, wide, solid half-sphere in satin white ceramic, with one broad, soft highlight on its upper left. A small, perfectly round white knob sits on top, joined by a short neck.
- Tray: directly below the dome, one thick horizontal white bar with fully rounded ends. It extends beyond the dome by about 10% of the dome's width on each side.
- Inlay: one continuous teal enamel line runs around the bottom edge of the dome, just above the tray. It is about 3% of the image width high.
- Heat: above the dome, exactly three short, thick, gently curved S-shaped waves with rounded ends, one above the knob and one on each side. They glow orange #FF8A3D with an amber core #FFC078 and a small, soft glow, at most 4% of the image width wide. They are solid sculpted shapes, not real steam.
- Celebration: exactly two small, solid four-pointed sparkle stars in light teal #5FD8CC with softly rounded points, one at the upper left and a slightly smaller one at the upper right. Both have clear black space around them and do not glow.
The feeling is warm, celebratory and refined. There is no visible food, no hand, no waiter and no table.

STYLE:
Premium 3D icon for the round display of a luxury built-in oven. Calm, modern, expensive and minimal, like the icon set of a high-end European appliance brand. Sculpted from a few thick, simple volumes with generous rounded bevels (like precision-cast ceramic). Every part is chunky: unless the subject section says otherwise, no part is thinner than 5% of the image width.

MATERIALS AND COLOURS (use only these unless the subject section names another colour):
- Main body: satin warm-white ceramic, #EEF1F5, shading softly to cool light grey #AEB6BF on the sides that turn away from the light. It must never go darker than #7C858F on the outline, so the shape stays clearly readable on black.
- Accent: smooth polished teal enamel, #0FA99C, with lighter teal #5FD8CC on its highlights. Teal is the brand colour and is used only on the parts named in the subject section.
- Heat (only if the subject section mentions it): glowing orange #FF8A3D with a lighter amber core #FFC078.

CAMERA:
Straight front view, 100 mm lens, almost orthographic, level and not rotated, tilted down by about 5 degrees so only a thin sliver of the top faces is visible. No dramatic perspective. All icons of this set share this camera.

LIGHTING:
One very large softbox from the upper left, a weaker soft fill from the right, and a thin crisp neutral rim light that runs around the complete outline, so every edge separates from the black. Soft, controlled highlights; no harsh hot spots and no reflections of a studio or room.

QUALITY:
Physically based render, clean smooth surfaces, razor-sharp silhouette, perfect anti-aliasing, crisp focus everywhere (no depth of field). It is shown only at about 84 x 84 px on the device, so it must be recognised in less than one second at that size.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. The only light allowed outside the subject is the small soft glow described above; it must fade fully to #000000 well before the edges of the image. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 82% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; realistic steam or smoke, flames, chrome mirror reflections, confetti, cutlery, more than two sparkles, black or dark outer surfaces; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

---

# آیکون‌های ریز: تنظیمات و فهرست‌ها

این‌ها فقط **۲۸ پیکسل** نمایش داده می‌شوند. برای همین پرامتشان عمداً ساده، تخت و ضخیم است، چون جزئیات سه‌بعدی در این اندازه فقط لکه می‌شود.

<a id="p-set-lang"></a>

## ۳۷. زبان

<img src="current/png/set_lang.png" width="140" alt="set_lang">

- **نام فایل:** `set_lang.png` (یا `set_lang.jpg`)
- **محل نمایش:** تنظیمات، ۲۸ پیکسل

```text
Create one bold, minimal interface pictogram: a globe, meaning "language".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One simple globe made only of lines, perfectly symmetrical left-right and top-bottom.
- One large white circle as the outline of the globe.
- One white vertical ellipse in its centre that touches the circle exactly at the top and bottom. Its width is about 42% of the circle's width.
- Two straight horizontal teal lines that cross the globe, one above the centre and one below it at equal distances. They end exactly at the inside edge of the circle. The lines are meant to cross the ellipse.
All spaces between the lines stay open and black. No continents, no stand, no speech bubble, no letters and no flags.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed extremely small (28 x 28 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 6 to 7% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- White #EEF1F5 for the circle and the ellipse
- Brand teal #0FA99C for the two horizontal lines

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-set-clock"></a>

## ۳۸. ساعت

<img src="current/png/set_clock.png" width="140" alt="set_clock">

- **نام فایل:** `set_clock.png` (یا `set_clock.jpg`)
- **محل نمایش:** تنظیمات، ۲۸ پیکسل

```text
Create one bold, minimal interface pictogram: a wall clock, meaning "set the clock".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One simple round clock.
- One large, perfect white circle as the outline, with a pure black inside.
- Two teal hands that join smoothly in the exact centre. The long hand points straight up (12 o'clock) and reaches about 60% of the inner radius. The shorter hand points right and slightly down (4 o'clock) and reaches about 45% of the inner radius.
No numbers, no hour marks, no second hand, no extra centre dot, no bells, no buttons and no feet, so it cannot be mistaken for an alarm clock or a stopwatch.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed extremely small (28 x 28 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 8 to 9% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- White #EEF1F5 for the circle
- Brand teal #0FA99C for both hands

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-set-date"></a>

## ۳۹. تاریخ

<img src="current/png/set_date.png" width="140" alt="set_date">

- **نام فایل:** `set_date.png` (یا `set_date.jpg`)
- **محل نمایش:** تنظیمات، ۲۸ پیکسل

```text
Create one bold, minimal interface pictogram: a calendar page, meaning "set the date".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One simple calendar page seen straight from the front.
- Page: one white outlined square with rounded corners (corner radius about 16% of its width) and a pure black inside.
- Header: one straight white horizontal line across the full width of the page, about one third of the way down, joined to both sides.
- Binding: exactly two short vertical white lines with round ends that cross the top edge of the page, placed symmetrically at about 28% and 72% of its width. Their lower ends do not touch the header line.
- Day: below the header line, exactly one solid teal rounded square, centred in the remaining area. Its width is about 26% of the page width, and there is clear black space all around it.
No numbers, no letters, no grid and no other day squares.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed extremely small (28 x 28 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 7 to 8% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- White #EEF1F5 for the page, header line and binding
- Brand teal #0FA99C for the single day square

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-set-knock"></a>

## ۴۰. حساسیت ضربه

<img src="current/png/set_knock.png" width="140" alt="set_knock">

- **نام فایل:** `set_knock.png` (یا `set_knock.jpg`)
- **محل نمایش:** تنظیمات، ۲۸ پیکسل

```text
Create one bold, minimal interface pictogram: a knock on the glass, meaning "knock sensitivity".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
A simple symbol for knocking on the oven glass: a point of contact with waves spreading from it to the right.
- Contact point: one solid white dot on the left side, vertically centred. Its diameter is about 26% of the image width.
- Waves: exactly two teal arcs to the right of the dot, like sound waves. Both are parts of circles that share the centre of the dot. Each arc spans about 100 degrees, is centred on the horizontal axis and bulges to the right. The outer arc is clearly longer than the inner arc. The gap between the dot and the inner arc equals the gap between the two arcs.
The whole group is optically centred in the image. No hand, finger or fist, no loudspeaker, no upward-pointing Wi-Fi symbol and no door.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed extremely small (28 x 28 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 8 to 9% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- White #EEF1F5 for the dot
- Brand teal #0FA99C for the two arcs

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-set-theme"></a>

## ۴۱. ظاهر صفحه

<img src="current/png/set_theme.png" width="140" alt="set_theme">

- **نام فایل:** `set_theme.png` (یا `set_theme.jpg`)
- **محل نمایش:** تنظیمات، ۲۸ پیکسل

```text
Create one bold, minimal interface pictogram: a half-filled circle, meaning "screen appearance".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One perfect circle split exactly in half by a vertical edge through its centre.
- Outline: one complete white circle.
- Right half: completely filled with solid teal that directly touches the white outline (no gap), with a perfectly straight vertical left edge.
- Left half: pure black and empty.
No sun, no moon, no rays, no extra dividing line, no gradient between the two halves and no other marks.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed extremely small (28 x 28 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 8 to 9% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- White #EEF1F5 for the circle outline
- Brand teal #0FA99C for the filled right half

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-ic-moon"></a>

## ۴۲. حالت تیره

<img src="current/png/ic_moon.png" width="140" alt="ic_moon">

- **نام فایل:** `ic_moon.png` (یا `ic_moon.jpg`)
- **محل نمایش:** تنظیمات ← ظاهر صفحه، ۲۸ پیکسل

```text
Create one bold, minimal interface pictogram: a crescent moon, meaning "dark theme".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One single crescent moon.
- Shape: a clean, plump crescent made from one large circle with a slightly smaller circle cut out of its upper right. The open side faces the upper right, and the thickest part of the crescent is at the lower left, where it is about 28% of the moon's width. Both tips are softly rounded.
- Fill: the crescent is completely solid, with no outline.
The crescent is optically centred in the image. No stars, no face, no clouds, no craters and no full-moon disc behind it.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed extremely small (28 x 28 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 8 to 9% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- Light teal #5FD8CC for the whole crescent

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-ic-sun"></a>

## ۴۳. حالت روشن

<img src="current/png/ic_sun.png" width="140" alt="ic_sun">

- **نام فایل:** `ic_sun.png` (یا `ic_sun.jpg`)
- **محل نمایش:** تنظیمات ← ظاهر صفحه، ۲۸ پیکسل

```text
Create one bold, minimal interface pictogram: a sun, meaning "light theme".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One simple, perfectly symmetrical sun.
- Core: one solid circle in the exact centre, about 34% of the image width in diameter.
- Rays: exactly eight identical, short, straight rays with round ends, at exact 45-degree steps (up, down, left, right and the four diagonals). Each ray is about 13% of the image width long, including its round ends, and points straight away from the centre. The gap between the core and every ray is the same and clearly visible.
No face, no clouds, no triangular or wavy rays and no glow.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed extremely small (28 x 28 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 7 to 8% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- Warm amber #FFC078 for the core and all rays

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 80% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-ic-play"></a>

## ۴۴. شروع فوری

<img src="current/png/ic_play.png" width="140" alt="ic_play">

- **نام فایل:** `ic_play.png` (یا `ic_play.jpg`)
- **محل نمایش:** نحوه‌ی شروع، ۲۸ پیکسل

```text
Create one bold, minimal interface pictogram: a play triangle, meaning "start now".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One single play triangle pointing exactly to the right.
- Shape: an equilateral triangle with three strongly rounded corners and a perfectly vertical left side. It is symmetrical above and below the horizontal axis.
- Fill: completely solid.
- Position: shifted very slightly to the right so that it looks optically centred.
No circle or button around it, no outline, no second triangle and no motion lines.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed extremely small (28 x 28 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 8 to 9% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- Brand teal #0FA99C for the whole triangle

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 68% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-ic-delay"></a>

## ۴۵. شروع با تأخیر

<img src="current/png/ic_delay.png" width="140" alt="ic_delay">

- **نام فایل:** `ic_delay.png` (یا `ic_delay.jpg`)
- **محل نمایش:** نحوه‌ی شروع، ۲۸ پیکسل

```text
Create one bold, minimal interface pictogram: a clock with a dashed outline, meaning "delayed start".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One simple round clock whose outline is dashed, to show waiting.
- Outline: one large, perfect circle made of exactly 8 identical, thick, curved white dashes with round ends. They are spaced evenly and symmetrically, with one gap exactly at the top. Each visible black gap, measured between the round ends, is about as wide as one line.
- Hands: two teal hands join smoothly in the exact centre. The long hand points straight up and reaches about 50% of the circle's radius. The shorter hand points right and slightly down (4 o'clock) and reaches about 40% of the radius.
The inside of the circle is otherwise pure black. No numbers, no hour marks, no arrow and no hourglass.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed extremely small (28 x 28 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 8 to 9% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- White #EEF1F5 for the 8 dashes
- Brand teal #0FA99C for both hands

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 78% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

---

# نشانگرهای خیلی ریز

کوچک‌ترین آیکون‌ها، بین ۱۶ تا ۳۲ پیکسل. فقط یک شکل ساده و ضخیم.

<a id="p-ui-lamp"></a>

## ۴۶. نشانگر روشن بودن چراغ

<img src="current/png/ui_lamp.png" width="140" alt="ui_lamp">

- **نام فایل:** `ui_lamp.png` (یا `ui_lamp.jpg`)
- **محل نمایش:** بالای نمایشگر وقتی چراغ روشن است، ۱۸ پیکسل

```text
Create one bold, minimal interface pictogram: a small light bulb status symbol, meaning "the light is on".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One simple upright light bulb, left-right symmetrical.
- Glass: one completely solid, round bulb shape that narrows at the bottom into a short, straight neck with a flat lower edge.
- Base: below it, exactly one thick horizontal bar with round ends, about as wide as the neck. It is separated from the glass by a clear black gap.
The glass and the base together form the one symbol, in one single colour. No rays, no filament, no highlight, no glow and no second bar.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed extremely small (18 x 18 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 10% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- Golden yellow #F2C94C for the whole icon

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 84% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-ui-check"></a>

## ۴۷. تیک انتخاب

<img src="current/png/ui_check.png" width="140" alt="ui_check">

- **نام فایل:** `ui_check.png` (یا `ui_check.jpg`)
- **محل نمایش:** کنار گزینه‌ی فعال در فهرست‌ها، ۲۲ پیکسل

```text
Create one bold, minimal interface pictogram: a check mark, meaning "this option is selected".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One single, bold check mark (tick).
- Shape: one continuous thick line with fully round ends and a smooth round corner at the bottom. The short left arm goes down to the right, and the long right arm goes up to the right. The long arm is about 2.5 times as long as the short arm, and the angle between the arms is 90 degrees.
- Both arms have exactly the same thickness along their whole length. This is not a brush stroke and not handwriting.
The mark is optically centred. No circle, no box and no second check mark.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed extremely small (22 x 22 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 11 to 12% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- Brand teal #0FA99C for the whole check mark

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 76% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-ui-power"></a>

## ۴۸. روشن کردن فر

<img src="current/png/ui_power.png" width="140" alt="ui_power">

- **نام فایل:** `ui_power.png` (یا `ui_power.jpg`)
- **محل نمایش:** صفحه‌ی ساعت (فر خاموش)، ۲۶ پیکسل

```text
Create one bold, minimal interface pictogram: the standard power symbol, meaning "hold to turn the oven on".

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
The internationally known power symbol, exactly left-right symmetrical.
- Arc: one thick circular arc, like a circle with an opening at the top. The opening is centred on the 12 o'clock position and spans about 80 degrees. Both ends of the arc are fully round.
- Bar: one straight vertical line with round ends and the same thickness as the arc. It sits exactly in the middle of the opening, starts slightly above the top of the circle and ends slightly above its centre. There is clear black space between the bar and both ends of the arc.
The arc and the bar together form the one symbol. No outer circle, no button, no disc, no glow and no lightning bolt.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed extremely small (26 x 26 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 9 to 10% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- Brand teal #0FA99C for the arc and the bar

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 82% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

<a id="p-favicon"></a>

## ۴۹. آیکون تب مرورگر

<img src="current/png/favicon.png" width="140" alt="favicon">

- **نام فایل:** `favicon.png` (یا `favicon.jpg`)
- **محل نمایش:** تب مرورگر، ۱۶ تا ۳۲ پیکسل

```text
Create one bold, minimal interface pictogram: a plus sign used as a browser tab icon.

If a reference image is attached, use it only for the idea and the layout. Redraw it completely in the style described below; do not copy its flat look.

SUBJECT:
One single, bold plus sign, symmetrical in both directions.
- Shape: one solid plus sign made of one horizontal and one vertical bar. Both bars are 80% of the image width long and 24% of the image width thick. They form one shape without any visible seam.
- Corners: the four bar ends are flat, not round. Their outer corners are only very slightly rounded (about 2% of the image width), and the four inner corners are sharp.
No circle, disc, ring, box or outline around or behind the plus.

STYLE:
Bold minimalist pictogram from the interface of a luxury built-in oven. Pure flat 2D vector look, straight front view, no perspective, no 3D, no bevel, no texture and no lighting effects. It is displayed extremely small (16 x 16 to 32 x 32 px), so simplicity matters more than detail: only the few shapes listed in the subject section, nothing else.

LINE AND SHAPE RULES (the subject section wins if it says something different):
- All lines have one single uniform thickness of about 24% of the image width, with fully round caps and smooth round joins.
- Every gap between two separate shapes is at least as wide as one line, so nothing merges when the icon is scaled down.
- Geometry is mathematically clean: true circles, straight lines, exact symmetry where described, optically centred.
- Solid, fully opaque, evenly filled colours: no gradients, no outlines around the lines, no glow, no shadow.

COLOURS (use only these):
- Brand teal #0FA99C for the whole plus

QUALITY:
Looks like a professionally drawn vector icon exported to a bitmap: razor-sharp edges, perfect anti-aliasing, high contrast against the black.

BACKGROUND (very important):
One single flat colour: pure solid black, exact hex #000000 (RGB 0, 0, 0), filling the whole square from edge to edge. No gradient, no vignette, no dark grey, no navy tint, no floor, no table, no wall, no horizon line, no reflection under the subject, no cast shadow, no dust, no background pattern, no border, no badge, and no circle, tile or card behind the subject. No glow or light spill on the background at all. The four corners and all four edges must be pure #000000.

FORMAT:
Square 1:1 image, at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern). Exactly one subject, perfectly centred. It fills about 80% of the width or height (whichever is larger), with clear black margins on every side. Nothing touches or is cropped by the edges.

AVOID:
Any text, letters, numbers, logos, brand marks, watermark or signature; hands, people or animals; extra objects, duplicates or several versions in one image; icon sheets, mock-ups, phone or screen frames; 3D effects, gradients, shadows, thin hairlines, sketchy or hand-drawn lines, decorative extras; blur, noise, film grain, jagged edges; any background other than pure #000000.
```

---

# رینگ فلزی ولوم

بافت رینگ استیلی که با چرخاندن ولوم می‌چرخد.

<a id="p-knob-ring"></a>

## ۵۰. رینگ استیل

<img src="current/png/knob_ring.png" width="140" alt="knob_ring">

- **نام فایل:** `knob_ring.png` (یا `knob_ring.jpg`)
- **محل نمایش:** دور نمایشگر، تا ۶۰۰ پیکسل. عکس باید **دقیقاً تا لبه‌ها** برود و حاشیه نداشته باشد

```text
Create one photorealistic material image: the brushed stainless-steel ring of a premium rotary oven knob, seen exactly from the front.

If a reference image is attached, use it only for the exact position and proportions of the ring. Make the steel far more realistic than in the reference.

SUBJECT:
One single flat, perfectly circular metal ring (annulus).
- Outer edge: a perfect circle that exactly touches the middle of all four sides of the image. The outer diameter is 100% of the image width, with no margin, and nothing is cropped.
- Inner edge: a perfect circle with exactly the same centre. The inner diameter is 82% of the image width, so the visible steel band is 9% of the image width wide all the way around.
- Centre hole: everything inside the inner edge is pure black #000000 and completely empty, because the app places the round screen there.
- Corners: the four areas outside the outer circle are pure black #000000.

MATERIAL:
Real brushed stainless steel in neutral cool grey, with a base tone between #7F858D and #A4AAB1.
- Very fine, dense, concentric brushed lines that follow the ring exactly around its centre. They are irregular in length and brightness, like real circular brushing.
- About 40 subtle but visible short, fine scratches in random directions, spread evenly around the whole band, plus tiny natural specks. They matter because the ring rotates in the app and these marks let the user see it turning. They should look like honest, light use of a premium product, not like damage or dirt.
- The outer and inner edges each have a very thin, clean, machined bevel, about 0.5% of the image width.
- No engraved lines, notches, dots, pointer, numbers, knurling, holes, screws or logo.

LIGHTING (very important):
Completely flat, even, shadow-free light with the same brightness all the way around the ring. There must be no bright streaks, no cone-shaped reflections, no light or dark side, no gradient around the ring and no shadow. The app rotates this image like a real knob, so any reflection or shadow painted into it would turn with the ring and look wrong.

CAMERA:
Exact orthographic front view, 90 degrees to the surface: no perspective, no tilt and no visible side wall. Both circles are mathematically perfect and concentric. Everything is perfectly sharp.

BACKGROUND (very important):
Pure solid black, exact hex #000000 (RGB 0, 0, 0), in the centre hole and in all four corners. No gradient, vignette, dark grey, glow, reflection or shadow anywhere on the black.

FORMAT:
Square 1:1 image, ideally 2048 x 2048 px and at least 1024 x 1024 px, opaque (no transparency and no checkerboard pattern).

AVOID:
A full knob or a screen, a filled centre, an oval or tilted ring, uneven band width, margins around the ring, a cropped ring, cone-shaped highlights, mirror chrome, gold or blue tints, rust, dirt, deep damage, any text, numbers, logo or watermark, blur, and any background other than pure #000000.
```

---

<a id="fix"></a>

# پرامت‌های اصلاح

اگر نتیجه تقریباً خوب بود، لازم نیست از اول شروع کنید. یکی از این‌ها را در همان گفت‌وگو (مثلاً در ChatGPT یا Gemini) بفرستید. برای رینگ ولوم فقط مورد آخر را استفاده کنید.

## پس‌زمینه کاملاً مشکی نیست

```text
Keep the subject exactly as it is: same shape, size, position, colours and light. Change only the background. Replace it with one flat, pure black colour, exact hex #000000, from edge to edge. Remove every gradient, vignette, grey haze, floor, reflection, shadow, frame and any shape behind the subject. If glowing parts have a small soft glow, keep it, but let it fade fully to #000000 well before the edges. All four corners and edges must be exactly #000000.
```

## تصویر خیلی کوچک است، بریده شده یا وسط نیست

برای دو عکس چراغ (`home_lamp_off` و `home_lamp_on`) از این استفاده نکنید، چون جایشان باید با هم یکی بماند.

```text
Keep exactly the same subject, style, colours, light and pure black #000000 background. Change only the framing. Show the complete subject, perfectly centred in a square 1:1 image and filling about 80% of the width or height (whichever is larger), with clear black margins on every side. Nothing may be cropped or touch the edges.
```

## جزئیات زیاد است و در اندازه‌ی کوچک خوانا نیست

```text
Keep the same idea, colours, camera and pure black #000000 background, but simplify the icon. Remove all small decorative details, make the remaining shapes thicker and bolder, and make the gaps between them wider. It must be recognised in less than one second when scaled down to a very small size. Do not add anything new.
```

## سبک آیکون با بقیه فرق دارد

اول یکی از آیکون‌های خوبِ **همان گروه** را ضمیمه کنید، بعد این را بفرستید:

```text
Use the attached image only as the style reference. Redraw my previous icon with the same subject and the same colour for each part. Match the reference's surface style, lighting (if it has any), camera angle, corner softness, overall brightness and size in the frame. Do not copy the subject of the reference. Keep the background pure black #000000 from edge to edge, with no text.
```

## یکدست کردن حالت‌های پخت

عکس خوبِ `mode_conv` را ضمیمه کنید و این متن را **قبل از پرامت کامل** آن حالت بگذارید:

```text
The attached image is the finished master template of this icon set. Keep its frame, part positions, sizes, camera, style and black background exactly the same; here the attached image is also the style reference. Change only which parts are ON or OFF, and add or replace only the parts named in the prompt below.
```

## رینگ ولوم کاملاً گرد نیست یا تا لبه‌ها نمی‌رسد

```text
Keep exactly the same brushed steel material, scratches and flat, even lighting. Correct only the geometry. Show one perfectly circular, concentric ring in exact orthographic front view. Its outer edge must exactly touch the middle of all four sides of the square image (outer diameter 100% of the image width, no margin and no cropping). Its inner diameter must be exactly 82% of the image width. The centre hole and the four corners must be pure black #000000.
```
