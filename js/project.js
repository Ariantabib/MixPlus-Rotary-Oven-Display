/* Default project: cooking modes, programs and the full screen flow (nodes + edges).
   Everything here can be changed live in the editor; it is only the starting point. */
(function () {
  const A = (window.App = window.App || {});
  const L = (fa, en, tr) => ({ fa, en, tr: tr || en });
  const probeRow = { id: 'probe', field: 'probe', showIf: 'probe' };

  A.defaultProject = function () {
    return A.mirrorX({
      version: 3,
      savedAt: 0,
      meta: { name: 'Fartokar knob UI' },
      settings: { longPressMs: 700, lampOnCook: true },
      start: 'off',
      assets: {},
      saved: [],

      /* Heating modes. relays = which outputs of the power board this mode uses. */
      modes: [
        { id: 'conv', name: L('پخت معمولی', 'Conventional', 'Üst-alt ısıtma'), desc: L('المنت بالا + پایین · کیک، نان، شیرینی', 'Top + bottom · cakes, bread'), relays: ['top', 'bottom'], temp: 180, min: 30, max: 250 },
        { id: 'fan', name: L('هوای داغ', 'Hot air', 'Fanlı'), desc: L('فن + المنت حلقوی · پخت چند طبقه', 'Fan + ring · multi-level'), relays: ['ring', 'fan'], temp: 170, min: 30, max: 250 },
        { id: 'pizza', name: L('پیتزا', 'Pizza', 'Pizza'), desc: L('فن + پایین + حلقوی · کف ترد', 'Fan + bottom + ring · crispy base'), relays: ['bottom', 'ring', 'fan'], temp: 220, min: 50, max: 250 },
        { id: 'grill', name: L('گریل', 'Grill', 'Izgara'), desc: L('گریل بالا · برشته کردن رویه', 'Top grill · browning'), relays: ['grill'], temp: 230, min: 50, max: 250 },
        { id: 'grillfan', name: L('گریل با فن', 'Fan grill', 'Fanlı ızgara'), desc: L('گریل + فن · مرغ و گوشت', 'Grill + fan · meat & poultry'), relays: ['grill', 'fan'], temp: 200, min: 50, max: 250 },
        { id: 'spit', name: L('سیخ گردان', 'Rotisserie', 'Döner şiş'), desc: L('گریل + سیخ گردان · مرغ کامل', 'Grill + spit · whole chicken'), relays: ['grill', 'turnspit'], temp: 220, min: 50, max: 250 },
        { id: 'spit_empty', name: L('جوجه‌گردان خالی', 'Empty rotisserie', 'Boş çevirme şişi'), desc: L('فقط چرخش سیخ، بدون حرارت', 'Spit rotation only, no heat', 'Isıtmasız şiş çevirme'), relays: ['turnspit'], temp: 0, min: 0, max: 0, heat: false },
        { id: 'meat_probe', name: L('میت‌پراب', 'Meat probe', 'Et probu'), desc: L('پخت تا دمای هدف داخل گوشت', 'Cook to a target core temperature', 'Hedef iç sıcaklığa kadar pişirme'), relays: ['top', 'bottom'], temp: 180, min: 110, max: 250, probeTarget: 70 },
        { id: 'bottom', name: L('المنت پایین', 'Bottom heat', 'Alt ısıtma'), desc: L('فقط پایین · کف کیک و پای', 'Bottom only · pies'), relays: ['bottom'], temp: 160, min: 30, max: 250 },
        { id: 'top', name: L('المنت بالا', 'Top heat', 'Üst ısıtma'), desc: L('فقط بالا · طلایی کردن رویه', 'Top only · finishing'), relays: ['top'], temp: 180, min: 30, max: 250 },
        { id: 'defrost', name: L('یخ‌زدایی', 'Defrost', 'Buz çözme'), desc: L('فقط فن، بدون حرارت', 'Fan only, no heat'), relays: ['fan'], temp: 0, min: 0, max: 0, heat: false },
      ],

      /* Ready programs. group 'recipe' -> «دستور پخت», 'practical' -> «کاربردی». time in minutes (0 = no timer). */
      programs: [
        { id: 'defrost', group: 'practical', name: L('یخ‌زدایی', 'Defrost', 'Buz çözme'), mode: 'defrost', temp: 0, time: 30, image: 'pr_defrost', preheat: false },
        { id: 'keepwarm', group: 'practical', name: L('گرم نگه‌داشتن', 'Keep warm', 'Sıcak tutma'), mode: 'conv', temp: 70, time: 0, image: 'pr_keepwarm', preheat: false },
        { id: 'dough', group: 'practical', name: L('ورآوردن خمیر', 'Dough proofing', 'Hamur mayalama'), mode: 'bottom', temp: 40, time: 45, image: 'pr_dough', preheat: false },
        { id: 'pizza', group: 'recipe', name: L('پیتزا', 'Pizza'), mode: 'pizza', temp: 220, time: 15, image: 'rec_pizza' },
        { id: 'cake', group: 'recipe', name: L('کیک', 'Cake', 'Kek'), mode: 'conv', temp: 175, time: 40, image: 'rec_cake' },
        { id: 'chicken', group: 'recipe', name: L('مرغ بریان', 'Roast chicken', 'Tavuk'), mode: 'grillfan', temp: 200, time: 60, image: 'rec_chicken' },
        { id: 'bread', group: 'recipe', name: L('نان', 'Bread', 'Ekmek'), mode: 'conv', temp: 200, time: 30, image: 'rec_bread' },
        { id: 'cookie', group: 'recipe', name: L('کوکی', 'Cookies', 'Kurabiye'), mode: 'fan', temp: 170, time: 12, image: 'rec_cookie' },
        { id: 'fish', group: 'recipe', name: L('ماهی', 'Fish', 'Balık'), mode: 'fan', temp: 180, time: 20, image: 'rec_fish' },
        { id: 'lasagna', group: 'recipe', name: L('لازانیا', 'Lasagna'), mode: 'conv', temp: 190, time: 35, image: 'rec_lasagna' },
        { id: 'veg', group: 'recipe', name: L('سبزیجات کبابی', 'Roasted vegetables', 'Közlenmiş sebze'), mode: 'grillfan', temp: 210, time: 25, image: 'rec_veg' },
      ],

      /* Screens (nodes). on = { trigger: { to, action, arg } }.
         Special targets: @back (previous screen), @home, @stay (stay here). */
      nodes: {
        sleep: { type: 'blank', title: L('صفحه خاموش', 'Screen off'), x: 0, y: 0, on: { wake: { to: 'off' } } },
        off: {
          type: 'clock', title: L('فر خاموش · ساعت', 'Oven off · clock'), x: 0, y: 190,
          params: { idle: 30, hint: L('برای روشن شدن، یک‌بار فشار دهید', 'Press once to turn on', 'Açmak için bir kez basın') },
          on: { press: { to: 'home', action: 'power_on' }, idle: { to: 'sleep' } },
        },
        welcome: {
          type: 'splash', title: L('لوگوی روشن شدن', 'Power-on logo'), x: 300, y: 190,
          params: { image: 'logo', text: L('', ''), duration: 1.6 },
          on: { timeout: { to: 'home' } },
        },
        home: {
          type: 'menu', title: L('خانه', 'Home'), x: 600, y: 120,
          params: { layout: 'ring', idle: 300 },
          items: [
            { id: 'resume', label: L('ادامه پخت', 'Back to cooking', 'Pişirmeye dön'), icon: 'home_resume', showIf: 'cooking', sub: 'cook' },
            { id: 'cook', label: L('پخت دستی', 'Manual cooking', 'Manuel'), icon: 'home_cook', desc: L('حالت، دما و زمان را خودتان انتخاب کنید', 'Pick mode, temperature and time') },
            { id: 'recipes', label: L('دستور پخت', 'Recipes', 'Tarifler'), icon: 'home_recipes', desc: L('برنامه‌های آماده برای هر غذا', 'Ready programs for each dish') },
            { id: 'practical', label: L('کاربردی', 'Practical', 'Pratik'), icon: 'home_practical', desc: L('یخ‌زدایی، گرم‌نگه‌داشتن، خمیر', 'Defrost, keep warm, dough') },
            { id: 'lamp', label: L('چراغ فر', 'Oven light', 'Fırın lambası'), icon: 'home_lamp', sub: 'lamp' },
            { id: 'settings', label: L('تنظیمات', 'Settings', 'Ayarlar'), icon: 'home_settings', desc: L('زبان، ساعت، تاریخ، ضربه', 'Language, clock, date, knock') },
          ],
          on: {
            'item:resume': { to: 'running' },
            'item:cook': { to: 'modes' },
            'item:recipes': { to: 'recipes' },
            'item:practical': { to: 'practical' },
            'item:lamp': { to: '@stay', action: 'lamp_toggle' },
            'item:settings': { to: 'settings' },
            long_press: { to: 'off', action: 'power_off' },
            idle: { to: 'off', action: 'power_off' },
          },
        },
        modes: {
          type: 'menu', title: L('انتخاب حالت پخت', 'Cooking modes'), x: 960, y: 0,
          params: { layout: 'carousel', source: 'modes', header: L('حالت پخت', 'Cooking mode', 'Pişirme modu') },
          on: { pick: { to: 'setup', action: 'select_mode' }, long_press: { to: '@back' } },
        },
        recipes: {
          type: 'menu', title: L('دستورهای پخت', 'Recipes'), x: 960, y: 200,
          params: { layout: 'carousel', source: 'programs:recipe', header: L('دستور پخت', 'Recipes', 'Tarifler') },
          on: { pick: { to: 'setup', action: 'select_program' }, long_press: { to: '@back' } },
        },
        practical: {
          type: 'menu', title: L('کاربردی', 'Practical'), x: 960, y: 400,
          params: { layout: 'carousel', header: L('کاربردی', 'Practical', 'Pratik') },
          items: [
            { id: 'defrost', label: L('یخ‌زدایی', 'Defrost', 'Buz çözme'), icon: 'pr_defrost' },
            { id: 'keepwarm', label: L('گرم نگه‌داشتن', 'Keep warm', 'Sıcak tutma'), icon: 'pr_keepwarm' },
            { id: 'dough', label: L('ورآوردن خمیر', 'Proofing', 'Mayalama'), icon: 'pr_dough' },
            { id: 'saved', label: L('برنامه‌های من', 'My programs', 'Programlarım'), icon: 'pr_saved' },
          ],
          on: {
            'item:defrost': { to: 'setup', action: 'select_program', arg: 'defrost' },
            'item:keepwarm': { to: 'setup', action: 'select_program', arg: 'keepwarm' },
            'item:dough': { to: 'setup', action: 'select_program', arg: 'dough' },
            'item:saved': { to: 'saved' },
            long_press: { to: '@back' },
          },
        },
        saved: {
          type: 'menu', title: L('برنامه‌های من', 'My programs'), x: 1320, y: 520,
          params: { layout: 'carousel', source: 'saved', header: L('برنامه‌های من', 'My programs', 'Programlarım'), empty: L('هنوز برنامه‌ای ذخیره نشده.\nبعد از پایان پخت «ذخیره» را بزنید.', 'Nothing saved yet.\nChoose “Save” when cooking ends.') },
          on: { pick: { to: 'setup', action: 'select_saved' }, long_press: { to: '@back' } },
        },
        settings: {
          type: 'menu', title: L('تنظیمات', 'Settings'), x: 960, y: 720,
          params: { layout: 'list', header: L('تنظیمات', 'Settings', 'Ayarlar') },
          items: [
            { id: 'lang', label: L('زبان', 'Language', 'Dil'), icon: 'set_lang' },
            { id: 'clock', label: L('ساعت', 'Clock', 'Saat'), icon: 'set_clock' },
            { id: 'date', label: L('تاریخ', 'Date', 'Tarih'), icon: 'set_date' },
            { id: 'knock', label: L('حساسیت ضربه', 'Knock sensitivity', 'Vuruş hassasiyeti'), icon: 'set_knock' },
            { id: 'theme', label: L('ظاهر صفحه', 'Appearance', 'Görünüm'), icon: 'set_theme' },
          ],
          on: { 'item:theme': { to: 'set_theme' }, 'item:lang': { to: 'set_lang' }, 'item:clock': { to: 'set_clock' }, 'item:date': { to: 'set_date' }, 'item:knock': { to: 'set_knock' }, long_press: { to: '@back' } },
        },
        set_lang: {
          type: 'menu', title: L('زبان', 'Language'), x: 1320, y: 760,
          params: { layout: 'list', header: L('زبان', 'Language', 'Dil'), checkField: 'lang' },
          items: [
            { id: 'fa', label: 'فارسی' },
            { id: 'en', label: 'English' },
            { id: 'tr', label: 'Türkçe' },
          ],
          on: {
            'item:fa': { to: '@back', action: 'set', arg: 'lang=fa' },
            'item:en': { to: '@back', action: 'set', arg: 'lang=en' },
            'item:tr': { to: '@back', action: 'set', arg: 'lang=tr' },
            long_press: { to: '@back' },
          },
        },
        set_clock: { type: 'value', title: L('تنظیم ساعت', 'Set clock'), x: 1320, y: 960, params: { init: 'clock', label: L('ساعت', 'Clock', 'Saat') }, on: { press: { to: '@back', action: 'apply_clock' }, long_press: { to: '@back' } } },
        set_date: { type: 'value', title: L('تنظیم تاریخ', 'Set date'), x: 1320, y: 1110, params: { init: 'date', label: L('تاریخ', 'Date', 'Tarih') }, on: { press: { to: '@back', action: 'apply_date' }, long_press: { to: '@back' } } },
        set_knock: {
          type: 'menu', title: L('حساسیت ضربه', 'Knock sensitivity'), x: 1320, y: 1260,
          params: { layout: 'list', header: L('حساسیت ضربه', 'Knock sensitivity', 'Vuruş hassasiyeti'), checkField: 'knock' },
          items: [
            { id: 'high', label: L('زیاد', 'High', 'Yüksek') },
            { id: 'medium', label: L('متوسط', 'Medium', 'Orta') },
            { id: 'low', label: L('کم', 'Low', 'Düşük') },
          ],
          on: {
            'item:high': { to: '@back', action: 'set', arg: 'knock=high' },
            'item:medium': { to: '@back', action: 'set', arg: 'knock=medium' },
            'item:low': { to: '@back', action: 'set', arg: 'knock=low' },
            long_press: { to: '@back' },
          },
        },
        set_theme: {
          type: 'menu', title: L('ظاهر صفحه', 'Appearance'), x: 1320, y: 1440,
          params: { layout: 'list', header: L('ظاهر صفحه', 'Appearance', 'Görünüm'), checkField: 'theme' },
          items: [
            { id: 'dark', label: L('تیره', 'Dark', 'Koyu'), icon: 'ic_moon' },
            { id: 'light', label: L('روشن', 'Light', 'Açık'), icon: 'ic_sun' },
          ],
          on: {
            'item:dark': { to: '@back', action: 'set', arg: 'theme=dark' },
            'item:light': { to: '@back', action: 'set', arg: 'theme=light' },
            long_press: { to: '@back' },
          },
        },
        setup: {
          type: 'summary', title: L('خلاصه و شروع پخت', 'Cooking setup'), x: 1320, y: 90,
          params: { rows: [{ id: 'temp', field: 'temp' }, { ...probeRow }, { id: 'time', field: 'time' }, { id: 'start', field: 'start' }] },
          on: {
            'item:temp': { to: 'set_temp' },
            'item:probe': { to: 'set_probe' },
            'item:time': { to: 'set_time' },
            'item:start': { to: 'set_start' },
            'item:go': { to: 'running', action: 'start_cooking' },
            long_press: { to: '@back' },
          },
        },
        set_temp: { type: 'value', title: L('تنظیم دما', 'Set temperature'), x: 1680, y: 0, params: { field: 'temp' }, on: { press: { to: '@back' }, long_press: { to: '@back' } } },
        set_time: { type: 'value', title: L('تنظیم زمان', 'Set time'), x: 1680, y: 150, params: { field: 'time' }, on: { press: { to: '@back' }, long_press: { to: '@back' } } },
        set_probe: { type: 'value', title: L('دمای هدف میت‌پراب', 'Target core temperature', 'Hedef iç sıcaklık'), x: 1680, y: 560, params: { field: 'probe' }, on: { press: { to: '@back' }, long_press: { to: '@back' } } },
        set_start: {
          type: 'menu', title: L('نحوه شروع', 'How to start'), x: 1680, y: 300,
          params: { layout: 'list', header: L('نحوه شروع', 'How to start', 'Başlatma'), checkField: 'sel.start' },
          items: [
            { id: 'now', label: L('فوری شروع شود', 'Start now', 'Hemen başlat'), icon: 'ic_play' },
            { id: 'preheat', label: L('اول پیش‌گرم شود', 'Preheat first', 'Önce ön ısıtma'), icon: 'ic_temp' },
            { id: 'delay', label: L('با تأخیر شروع شود', 'Delayed start', 'Gecikmeli başlat'), icon: 'ic_delay' },
          ],
          on: {
            'item:now': { to: '@back', action: 'set', arg: 'sel.start=now' },
            'item:preheat': { to: '@back', action: 'set', arg: 'sel.start=preheat' },
            'item:delay': { to: 'set_delay', action: 'set', arg: 'sel.start=delay' },
            long_press: { to: '@back' },
          },
        },
        set_delay: { type: 'value', title: L('زمان تأخیر', 'Delay'), x: 2040, y: 360, params: { field: 'delay' }, on: { press: { to: 'setup' }, long_press: { to: '@back' } } },
        running: {
          type: 'running', title: L('در حال پخت', 'Cooking'), x: 2040, y: 40,
          on: { press: { to: 'run_menu' }, long_press: { to: 'stop_confirm' }, done: { to: 'finished' } },
        },
        run_menu: {
          type: 'menu', title: L('گزینه‌های حین پخت', 'Options while cooking'), x: 2400, y: 0,
          params: { layout: 'carousel', header: L('حین پخت', 'While cooking', 'Pişirme sırasında') },
          items: [
            { id: 'temp', label: L('تغییر دما', 'Change temperature', 'Sıcaklığı değiştir'), icon: 'ic_temp' },
            { id: 'time', label: L('تغییر زمان', 'Change time', 'Süreyi değiştir'), icon: 'ic_time' },
            { id: 'lamp', label: L('چراغ فر', 'Oven light', 'Lamba'), icon: 'home_lamp', sub: 'lamp' },
            { id: 'stop', label: L('توقف پخت', 'Stop cooking', 'Durdur'), icon: 'ic_stop' },
          ],
          on: {
            'item:temp': { to: 'set_temp' },
            'item:time': { to: 'set_time' },
            'item:lamp': { to: '@stay', action: 'lamp_toggle' },
            'item:stop': { to: 'stop_confirm' },
            long_press: { to: '@back' },
          },
        },
        stop_confirm: {
          type: 'confirm', title: L('تأیید توقف', 'Confirm stop'), x: 2400, y: 290,
          params: { text: L('پخت متوقف شود؟', 'Stop cooking?', 'Pişirme durdurulsun mu?'), yes: L('توقف', 'Stop', 'Durdur'), no: L('ادامه', 'Continue', 'Devam'), icon: 'warn' },
          on: { yes: { to: 'home', action: 'stop_cooking' }, no: { to: '@back' } },
        },
        finished: {
          type: 'menu', title: L('پایان پخت', 'Cooking done'), x: 2400, y: 470,
          params: { layout: 'carousel', header: L('نوش جان!', 'Enjoy!', 'Afiyet olsun!'), headerImage: 'chef' },
          items: [
            { id: 'plus5', label: L('۵ دقیقه بیشتر', '+5 minutes', '+5 dakika'), icon: 'ic_plus' },
            { id: 'save', label: L('ذخیره در برنامه‌های من', 'Save to My programs', 'Kaydet'), icon: 'ic_save' },
            { id: 'home', label: L('بازگشت به خانه', 'Home', 'Ana sayfa'), icon: 'ic_home' },
          ],
          on: {
            'item:plus5': { to: 'running', action: 'add_time', arg: '5' },
            'item:save': { to: '@stay', action: 'save_program' },
            'item:home': { to: 'home', action: 'end_cooking' },
            long_press: { to: 'home', action: 'end_cooking' },
          },
        },
      },
    });
  };

  A.upgradeProject = function (p) {
    if (p.version !== 2) return p;
    const defaults = A.defaultProject();
    const clock = p.nodes.off;
    const legacy = clock?.on?.long_press;
    if (clock?.type === 'clock' && !clock.on.press && legacy?.to === 'welcome' && legacy.action === 'power_on') {
      clock.on.press = { ...legacy, to: p.nodes.home && p.nodes.welcome?.on?.timeout?.to === 'home' ? 'home' : legacy.to };
      delete clock.on.long_press;
      if (clock.params?.hint?.en === 'Press and hold to turn on') clock.params.hint = defaults.nodes.off.params.hint;
    }
    for (const id of ['spit_empty', 'meat_probe']) {
      if (!p.modes.some((mode) => mode.id === id)) p.modes.push(defaults.modes.find((mode) => mode.id === id));
    }
    const setup = p.nodes.setup;
    if (setup?.type === 'summary' && Array.isArray(setup.params?.rows) && setup.on && !p.nodes.set_probe && !setup.on['item:probe'] && !setup.params.rows.some((row) => row.id === 'probe')) {
      p.nodes.set_probe = defaults.nodes.set_probe;
      setup.params.rows.push({ ...probeRow });
      setup.on['item:probe'] = defaults.nodes.setup.on['item:probe'];
    }
    p.version = defaults.version;
    return p;
  };

  /* Flow editor is right-to-left: the first screen sits on the right. */
  A.mirrorX = function (p) {
    Object.values(p.nodes).forEach((n) => (n.x = 2760 - (n.x || 0)));
    return p;
  };
})();
