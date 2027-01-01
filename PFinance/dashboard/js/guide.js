/* PF dashboard: user guide overlay (opened by the «?» button in the header).
   Loaded in order by index.html after Recharts is ready; shares global scope with the other js/ files. */
    const GUIDE_ICONS = {
        start: 'M12 3v12M7 10l5 5 5-5M5 21h14',
        header: 'M4 6h16M4 12h10M4 18h7',
        filters: 'M3 5h18l-7 8v6l-4 2v-8L3 5z',
        kpi: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
        assets: 'M3 7h18v12H3zM3 11h18M7 15h3',
        charts: 'M3 17l6-6 4 4 8-8M15 7h6v6',
        spend: 'M12 2v20M17 6H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6',
        goals: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 16a4 4 0 100-8 4 4 0 000 8zM12 12h.01',
        tx: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
        calendar: 'M3 4h18v18H3zM16 2v4M8 2v4M3 10h18',
        phone: 'M7 2h10v20H7zM11 18h2',
        settings: 'M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4',
        data: 'M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3'
    };
    const GUIDE_TEXT = {
     "uk": {
      "title": "Як користуватися дашбордом",
      "sub": "Детальна інструкція по всіх розділах",
      "close": "Закрити",
      "toc": "Зміст",
      "quick": "Швидкий старт",
      "quickSteps": [
       "Додавай записи в застосунку PFinance на телефоні й підключи цей комп’ютер кодом («Більше → Дашборд»): дашборд показує ті самі записи, рахунки, бюджети й цілі та оновлюється сам.",
       "Вибери період у фільтрах під картками: цей місяць, останні 3 місяці, рік. Без фільтрів видно всі дані.",
       "Дивись картки зверху, графіки нижче і таблицю транзакцій. Клік по стовпчику або рядку відразу фільтрує дані."
      ],
      "sections": [
       {
        "k": "start",
        "t": "Дані з PFinance",
        "items": [
         [
          "Звідки дані",
          "Дашборд показує дані застосунку PFinance, збережені в цьому браузері. Нічого імпортувати не треба: щойно запис додано чи змінено в застосунку, дашборд оновлюється сам."
         ],
         [
          "Синхронізація",
          "Якщо в застосунку ввімкнено синхронізацію («Більше → Синхронізація»), дашборд під час роботи підтягує зміни з інших пристроїв так само, як застосунок. Окремо входити в дашборді не потрібно."
         ],
         [
          "Додати чи змінити запис",
          "Дашборд лише показує дані. Додавай, змінюй і видаляй записи в застосунку PFinance на телефоні."
         ]
        ]
       },
       {
        "k": "header",
        "t": "Шапка і кнопки",
        "items": [
         [
          "Групи кнопок",
          "Кнопки під логотипом розбиті на групи з ширшим проміжком між ними: календар, валюта, вигляд (тема, повний екран, налаштування), інструкція."
         ],
         [
          "Інструкція (знак питання)",
          "Відкриває цю інструкцію. Праворуч від логотипа дата останньої операції («станом на»)."
         ],
         [
          "Курси валют",
          "Курси валют дашборд бере з PFinance («Більше → Додаткові валюти»), тож суми збігаються із застосунком, а оновлені в застосунку курси дашборд підхоплює сам. Онлайн-курс потрібен лише для валюти, якої в застосунку немає."
         ],
         [
          "Календар",
          "Операції по днях місяця."
         ],
         [
          "Мова",
          "Завжди та сама, що в застосунку PFinance («Більше → Мова»), і змінюється разом із нею. Від неї залежать усі підписи, формат дат і чисел."
         ],
         [
          "Валюта",
          "Будь-яка з валют застосунку PFinance. Усі суми перераховуються в обрану валюту за курсами з застосунку, а якщо для валюти курсу там немає, то за онлайн-курсом."
         ],
         [
          "Тема",
          "Перемикає темну і світлу тему. Вибір запам'ятовується."
         ],
         [
          "Повноекранний режим",
          "Розгортає дашборд на весь екран. Те саме робить клавіша F."
         ],
         [
          "Налаштування (повзунки)",
          "Відкриває панель налаштувань (див. розділ «Налаштування»)."
         ]
        ]
       },
       {
        "k": "settings",
        "t": "Налаштування",
        "items": [
         [
          "Як відкрити",
          "Кнопка з повзунками під логотипом, на телефоні вкладка «Ще» → «Налаштування». Ліворуч у панелі список розділів. Зміни застосовуються й зберігаються відразу, окремої кнопки «Зберегти» немає."
         ],
         [
          "Картки й рахунки",
          "Які рахунки показувати банківськими картками праворуч, у якому порядку, з якою назвою, підписом і дизайном (8 готових або свої кольори). Баланс картки рахується з рухів рахунку в PFinance. Якщо валюта рахунку відрізняється від валюти дашборду, великою цифрою показується баланс у валюті рахунку, а під ним у валюті дашборду."
         ],
         [
          "Заощадження",
          "Картка «Заощадження» з’явиться, щойно ви позначите рахунки заощаджень (за замовчуванням жоден не вибраний; «Повернути стандартні» скидає вибір) або впишете слово чи тег (кілька — через кому, напр. відклав, #заощадження). Перемикач «Показувати картку» ховає її."
         ],
         [
          "Відображення сум",
          "0, 1 або 2 знаки після коми і скорочення великих сум (від 10 000: 12,3 тис., 1,25 млн). Осі графіків завжди без копійок."
         ],
         [
          "Режим приватності",
          "Розмиває всі суми, зручно, коли показуєш екран іншим. Вмикається тут, клавішею P або автоматично при відкритті дашборду («Вмикати при відкритті дашборду»). Поки він увімкнений, на екрані видно позначку."
         ]
        ]
       },
       {
        "k": "filters",
        "t": "Фільтри і період",
        "items": [
         [
          "Де фільтри",
          "На комп’ютері панель фільтрів стоїть під головними картками. Коли прокрутити нижче, угорі з’являється смуга з вибраними фільтрами: ✕ прибирає один, «Скинути» всі, а «Фільтри» відкриває панель. Закрити її можна кліком поза нею, ще раз кнопкою «Фільтри» або клавішею Esc."
         ],
         [
          "Швидкі періоди",
          "Цей місяць, Останні 3 міс., З початку року, Минулий рік. Один клік виставляє рік і місяці. У січні й лютому «Останні 3 міс.» недоступні, бо охоплюють два роки. Усі дані повертає «Скинути»."
         ],
         [
          "Рік і місяці",
          "Клік вибирає один рік чи місяць. Щоб вибрати кілька поспіль, натисни перший і протягни мишею до останнього. Картки й графіки рахуються за вибраний період, а баланси рахунків завжди поточні."
         ],
         [
          "Рахунок, категорія, підкатегорія",
          "Звужують дані до конкретного рахунку чи статті. Список підкатегорій залежить від вибраної категорії."
         ],
         [
          "Примітка містить",
          "Пошук за текстом у примітці, наприклад назва магазину."
         ],
         [
          "Скинути",
          "Повертає всі фільтри до початкового стану."
         ]
        ]
       },
       {
        "k": "kpi",
        "t": "Головні картки",
        "items": [
         [
          "Доходи (всього)",
          "Сума доходів за вибраний період. Бейдж у куті порівнює середній місяць цього року з минулим роком, а вибраний період із тими самими місяцями рік тому."
         ],
         [
          "Витрати (всього)",
          "Сума витрат за період і їхня частка від доходу."
         ],
         [
          "Баланс",
          "Доходи мінус витрати. Відсоток угорі праворуч — частка доходу, яка лишилася."
         ],
         [
          "Заощадження",
          "Скільки ви відклали за обраний період: перекази на рахунки заощаджень мінус перекази з них, плюс записи з вашим словом або тегом у нотатці чи описі (позначена витрата чи переказ додається, дохід віднімається). Відсоток — частка від доходу. Картка з’являється, коли в Налаштування → Заощадження вибрано рахунок або вписано слово чи тег."
         ],
         [
          "Середні за місяць",
          "Середній дохід і середня витрата на місяць і на день у вибраному періоді. Незавершений поточний місяць не рахується."
         ],
         [
          "Резерв (подушка)",
          "На скільки місяців вистачить доступних грошей при середніх витратах за вибрані рік і місяці. Зазвичай ціль 3–6 місяців."
         ]
        ]
       },
       {
        "k": "assets",
        "t": "Банки та активи",
        "items": [
         [
          "Картки банків",
          "Праворуч від основних карток: твої рахунки-картки й банківські рахунки й кредитки з PFinance — залишок у валюті рахунку, середні надходження й витрати на місяць і на день та міні-графік. Які рахунки показувати і як, задається в Налаштування → Картки й рахунки; карток може бути стільки, скільки рахунків. Рахунок, показаний карткою, не повторюється в списку «Рахунків», але входить у загальну суму й «Доступно». Відсоток на картці рахується так само, як у застосунку. Знак у кутку картки, як і в рядках, показує галочку «Враховувати в підсумках»: «+» входить, «−» не входить. Клік по картці складає всі картки в стос або розкладає їх."
         ],
         [
          "Рахунки",
          "Рядки з сумою в кожній групі, як у вкладці «Рахунки» застосунку. Рахунки з однаковою назвою мають номер: «Готівка», «Готівка (2)». Угорі загальна сума, нижче «Доступно». Ці суми, підсумки груп і цілі показано у вибраній валюті, а кожен рахунок у своїй. Загальна сума — це всі рахунки, разом із прихованими в PFinance (рядків у них немає). «Доступно» — це «Разом» із застосунку: лише рахунки з галочкою «Враховувати в підсумках». Знак праворуч у рядку показує цю галочку: «+» входить, «−» не входить. Клік по знаку (у рядку чи на картці) перемикає його лише в дашборді, щоб поекспериментувати; при наступному відкритті дашборду знаки знову як у застосунку. Відсоток біля рядка, як у застосунку: частка в Активах, а для мінусового рахунку в Пасивах; у рахунків поза підсумками його немає. Стрілка біля заголовка згортає картку, клік по заголовку показує графік. Криптовалюта показує вартість у вибраній валюті й прибуток, якщо в застосунку вказано, скільки за неї заплачено."
         ],
         [
          "Перемикач «Доступно»",
          "Плюс або мінус біля рядка показує галочку «Враховувати в підсумках» з PFinance: рядок з плюсом входить у «Доступно» і в розрахунок резерву. Клік перемикає її лише в дашборді, до наступного відкриття."
         ],
         [
          "Сума неповна",
          "Якщо для якоїсь валюти немає курсу, під сумою з'являється попередження з переліком рядків. Додай курс цієї валюти в застосунку: «Більше → Додаткові валюти»."
         ]
        ]
       },
       {
        "k": "charts",
        "t": "Графіки і тренди",
        "items": [
         [
          "Тренди — доходи/витрати",
          "Лінії доходів і витрат по місяцях і їхнє ковзне середнє. «Місяців у середньому» задає, за скільки місяців згладжувати. Поточний, ще неповний місяць показано блідим пунктиром."
         ],
         [
          "Доходи за категоріями",
          "Окремі лінії для трьох найбільших категорій доходів по місяцях."
         ],
         [
          "Накопичений грошовий потік",
          "Як зростає (або падає) сума всіх доходів мінус витрат з часом. Відкривається кліком по заголовку «Рахунки»."
         ],
         [
          "Водоспад",
          "Клік по назві картки «Доходи (всього)» відкриває «водоспад»: скільки кожна стаття додає або забирає."
         ],
         [
          "Прогноз",
          "Відкривається кліком по заголовку «Тренди — Доходи/Витрати». Продовжує звичайну зміну останніх місяців, окремі незвичні місяці її не змінюють. Горизонт задає, на скільки місяців уперед, а вікно тренду, скільки останніх місяців брати за основу. Це орієнтир, а не гарантія."
         ],
         [
          "Доходи і витрати за категоріями",
          "Доходи показано кільцем, витрати стовпчиками: загальна сума й середня за місяць. Угорі видно, яку частку витрат сплачено готівкою, а яку картками. Клік по категорії витрат фільтрує за нею весь дашборд і відкриває її підкатегорії, «← Назад» повертає."
         ],
         [
          "Витрати за підкатегоріями",
          "Діаграма-павутинка з найбільшими підкатегоріями витрат. З’являється, коли їх щонайменше три; точна сума видна при наведенні."
         ],
         [
          "Підказки",
          "Наведи курсор на будь-яку точку чи стовпчик, щоб побачити точні суми."
         ]
        ]
       },
       {
        "k": "spend",
        "t": "Аналіз витрат",
        "items": [
         [
          "Найбільші витрати",
          "10 найбільших операцій за період. Цей блок і аномалії відкриває клік по назві картки «Витрати (всього)»; на телефоні вони завжди у вкладці «Витрати». Клік по рядку фільтрує дашборд за категорією й підкатегорією цієї операції та переводить до таблиці транзакцій."
         ],
         [
          "Аномалії за категорією",
          "Операції, які щонайменше втричі більші за середню в своїй категорії. Потрібно хоча б 3 операції в категорії."
         ],
         [
          "Рекурентні витрати",
          "Платежі з однаковою категорією, підкатегорією і сумою щонайменше у двох місяцях: підписки, оренда, страховки. Показано їхню частку в усіх витратах. Відкриваються кліком по заголовку «Витрати за категоріями»."
         ]
        ]
       },
       {
        "k": "goals",
        "t": "Бюджети і цілі",
        "items": [
         [
          "Місячні бюджети",
          "Поруч із графіком витрат за категоріями: скільки витрачено і який ліміт за вибрані у фільтрах роки й місяці; якщо період не вибрано, за поточний місяць. За кілька місяців або рік ліміти додаються. Перевищені бюджети червоні. Фільтри рахунку, категорії та нотатки на них не впливають. Ліміти на весь рік стоять нижче окремо, із витратами від початку року, а коли вибрано цілий рік, входять у загальні рядки. Ліміти задаються в застосунку PFinance."
         ],
         [
          "Факт / Ціль",
          "Порівнює фактичні доходи й витрати з цілями. Цілі доходу й витрат автоматично дорівнюють сумі місячних бюджетів доходів і витрат у PFinance. «М» показує середній місяць, «Р» рік: 12 місяців або стільки, скільки вибрано у фільтрі. Якщо ціль задано, у факт входять лише категорії з бюджетом (із загальним бюджетом усі витрати); категорії з річним лімітом не входять."
         ],
         [
          "Фінансова ціль",
          "Цілі задаються в застосунку PFinance («Рахунки», значок мішені). Якщо їх кілька, вони перемикаються вкладками вгорі картки. Дашборд показує прогрес, скільки залишилось, скільки відкладати щомісяця, чи встигаєш до дати, твій середній темп за 3 місяці й коли за цього темпу ціль буде досягнута."
         ]
        ]
       },
       {
        "k": "tx",
        "t": "Транзакції",
        "items": [
         [
          "Таблиця",
          "Доходи й витрати за поточними фільтрами: дата, тип, рахунок, категорія, підкатегорія, сума, примітка. Спочатку показано 10 останніх, кнопка «Показати всі» розгортає список. Переказів у таблиці немає, вони є в календарі."
         ],
         [
          "Фільтр одним кліком",
          "Клік по рахунку, категорії, підкатегорії чи примітці фільтрує весь дашборд за ними. Ще один клік знімає фільтр."
         ]
        ]
       },
       {
        "k": "calendar",
        "t": "Календар",
        "items": [
         [
          "Огляд по днях",
          "Крапка в куті дня означає, що є операції; червона — лише витрати. Клік по дню показує праворуч його операції й суми витрат і доходів."
         ],
         [
          "Навігація",
          "Стрілки гортають місяці, клік по назві місяця перемикає на огляд року, кнопка з крапкою повертає на сьогодні."
         ]
        ]
       },
       {
        "k": "phone",
        "t": "На телефоні",
        "items": [
         [
          "Нижня панель",
          "Огляд, Витрати, Тренди, Рахунки, Ще. Кожна вкладка показує свою частину дашборду."
         ],
         [
          "Вкладка «Ще»",
          "Кнопки шапки тими самими групами, а також Календар, Транзакції, Інструкція і Налаштування."
         ],
         [
          "Місяць і стрілки",
          "Перемикач Місяць/Рік і стрілки ‹ › над картками швидко змінюють період."
         ],
         [
          "Фільтри",
          "Відкриваються знизу як окрема панель. Закрий її кнопкою «Закрити» або тапом поза панеллю."
         ]
        ]
       },
       {
        "k": "data",
        "t": "Дані і приватність",
        "items": [
         [
          "Застосунок PFinance",
          "Записи ведуться в застосунку на телефоні. На комп’ютері з широким екраном сайт PFinance сам відкриває цей дашборд. Код для підключення: «Більше → Дашборд» у застосунку."
         ],
         [
          "Де зберігаються дані",
          "Тільки в цьому браузері на цьому пристрої. Синхронізація зберігає копію в хмарі PFinance. Після «Відключити» в застосунку на цьому комп’ютері не лишається записів. Сам дашборд звертається в мережу лише по курси валют і по свої налаштування."
         ],
         [
          "Інший браузер чи пристрій",
          "Підключи його новим кодом із застосунку («Більше → Дашборд»): дані й твої налаштування дашборда з’являться там самі."
         ],
         [
          "Налаштування",
          "Тема, валюта, фільтри, відкриті блоки, повзунки графіків і все з панелі налаштувань зберігаються самі у твоєму акаунті PFinance й відкриваються на кожному підключеному комп’ютері. Чи розмиті суми зараз, пам’ятає лише цей браузер. Мова, бюджети й цілі завжди як у застосунку."
         ],
         [
          "Режим приватності",
          "Клавіша P розмиває всі суми на екрані й повертає їх назад (див. розділ «Налаштування»)."
         ]
        ]
       }
      ]
     },
     "en": {
      "title": "How to use the dashboard",
      "sub": "A detailed guide to every section",
      "close": "Close",
      "toc": "Contents",
      "quick": "Quick start",
      "quickSteps": [
       "Add records in the PFinance app on your phone and connect this computer with a code (“More → Dashboard”): the dashboard shows the same records, accounts, budgets and goals and updates by itself.",
       "Choose a period in the filters below the cards: this month, last 3 months, a year. Without filters you see all data.",
       "Read the cards at the top, the charts below and the transaction table. Clicking a bar or a row filters the data right away."
      ],
      "sections": [
       {
        "k": "start",
        "t": "Data from PFinance",
        "items": [
         [
          "Where the data comes from",
          "The dashboard shows the PFinance app data stored in this browser. Nothing needs importing: as soon as a record is added or changed in the app, the dashboard updates by itself."
         ],
         [
          "Sync",
          "If sync is on in the app (“More → Sync”), the dashboard picks up changes from other devices while it is open, just like the app. No separate sign-in in the dashboard is needed."
         ],
         [
          "Add or change a record",
          "The dashboard only shows data. Add, change and delete records in the PFinance app on your phone."
         ]
        ]
       },
       {
        "k": "header",
        "t": "Header and buttons",
        "items": [
         [
          "Button groups",
          "The buttons under the logo form groups with a wider gap between them: calendar, currency, view (theme, full screen, settings), guide."
         ],
         [
          "Guide (question mark)",
          "Opens this guide. Next to the logo is the date of the latest transaction (“as of”)."
         ],
         [
          "Exchange rates",
          "The dashboard takes exchange rates from PFinance (“More → Extra currencies”), so the amounts match the app, and it picks up rates updated in the app by itself. An online rate is used only for a currency the app has no rate for."
         ],
         [
          "Calendar",
          "Transactions by day."
         ],
         [
          "Language",
          "Always the same as in the PFinance app (“More → Language”) and changes with it. It sets all labels and the date and number format."
         ],
         [
          "Currency",
          "Any currency of the PFinance app. All amounts are converted to the chosen currency at the app’s rates, or at the online rate if the app has none for it."
         ],
         [
          "Theme",
          "Switches between dark and light. Your choice is remembered."
         ],
         [
          "Full screen",
          "Expands the dashboard to the whole screen. The F key does the same."
         ],
         [
          "Settings (sliders)",
          "Opens the settings panel (see “Settings”)."
         ]
        ]
       },
       {
        "k": "settings",
        "t": "Settings",
        "items": [
         [
          "How to open",
          "The sliders button under the logo; on a phone, the “More” tab → “Settings”. The list of sections is on the left of the panel. Changes apply and are saved immediately; there is no separate “Save” button."
         ],
         [
          "Cards and accounts",
          "Which accounts appear as bank cards on the right, in which order, with which name, subtitle and design (8 presets or your own colours). The card balance comes from the account movements in PFinance. If the account currency differs from the dashboard currency, the big number is the balance in the account currency with the dashboard currency below it."
         ],
         [
          "Savings",
          "The «Savings» card appears as soon as you choose the savings accounts (none by default; «Restore default» clears the choice) or enter a word or tag (several separated by commas, e.g. saved, #savings). The «Show the card» switch hides it."
         ],
         [
          "Amount display",
          "0, 1 or 2 decimal places and short large amounts (from 10,000: 12.3K, 1.25M). Chart axes always use whole numbers."
         ],
         [
          "Privacy mode",
          "Blurs all amounts, handy when you show the screen to others. Switch it on here, with the P key or automatically when the dashboard opens (“Turn on when the dashboard opens”). While it is on, a marker is visible on screen."
         ]
        ]
       },
       {
        "k": "filters",
        "t": "Filters and period",
        "items": [
         [
          "Where the filters are",
          "On a computer the filter panel sits below the main cards. When you scroll past it, a bar with the chosen filters appears at the top: ✕ removes one, “Reset” all of them, and “Filters” opens the panel. Close it by clicking outside, with “Filters” again or with Esc."
         ],
         [
          "Quick periods",
          "This month, Last 3 mo., Year to date, Last year. One click sets the year and months. In January and February “Last 3 mo.” is unavailable because it spans two years. “Reset” brings back all data."
         ],
         [
          "Year and months",
          "A click picks one year or month. To pick several in a row, press the first one and drag to the last. Cards and charts use the selected period, while account balances are always current."
         ],
         [
          "Account, category, subcategory",
          "Narrow the data to one account or item. The subcategory list depends on the chosen category."
         ],
         [
          "Note contains",
          "Searches the note text, for example a shop name."
         ],
         [
          "Reset",
          "Returns all filters to their defaults."
         ]
        ]
       },
       {
        "k": "kpi",
        "t": "Main cards",
        "items": [
         [
          "Income (total)",
          "Total income for the period. The corner badge compares this year’s average month with last year’s, and a chosen period with the same months a year earlier."
         ],
         [
          "Expenses (total)",
          "Total expenses for the period and their share of income."
         ],
         [
          "Balance",
          "Income minus expenses. The percentage at the top right is the share of income left over."
         ],
         [
          "Savings",
          "How much you put aside in the selected period: transfers to the savings accounts minus transfers from them, plus records with your word or tag in the note or description (a marked expense or transfer is added, an income subtracted). The percentage is the share of income. The card appears once an account, word or tag is set in Settings → Savings."
         ],
         [
          "Monthly averages",
          "Average income and average expense per month and per day in the selected period. The unfinished current month is not counted."
         ],
         [
          "Emergency fund",
          "How many months your available money lasts at the average spending of the chosen year and months. A common target is 3–6 months."
         ]
        ]
       },
       {
        "k": "assets",
        "t": "Banks and assets",
        "items": [
         [
          "Bank cards",
          "To the right of the main cards: your card and bank accounts and credit cards from PFinance with the balance in the account currency, average monthly and daily in- and outflow and a mini chart. Settings → Cards & accounts sets which accounts show and how; there can be as many cards as accounts. An account shown as a card is not repeated in the Accounts list, but it still counts in the total and “Available”. The percentage on a card is worked out as in the app. The sign in the card’s corner, as in the rows, shows “Include in totals”: «+» counted, «−» not. Clicking a card stacks all the cards or spreads them out again."
         ],
         [
          "Accounts",
          "Rows with the amount in each group, as in the app’s Accounts tab. Accounts with the same name are numbered: “Cash”, “Cash (2)”. The total is at the top with “Available” below it. These amounts, the group totals and the goals are in the chosen currency, each account in its own. The total is every account, including ones hidden in PFinance (they have no row). “Available” is the app’s “Total”: only accounts with “Include in totals” on. The sign on the right of a row shows that setting: «+» counted, «−» not. Clicking the sign (in a row or on a card) switches it in the dashboard only, to experiment; the next time the dashboard opens, the signs follow the app again. The percentage next to a row is worked out as in the app: its share of assets, or of liabilities for a negative account; accounts outside the totals have none. The arrow next to the title collapses the card; clicking the title shows the chart. A cryptocurrency shows its value in the chosen currency, and its profit if the app knows how much was paid for it."
         ],
         [
          "“Available” switch",
          "Plus or minus next to a row shows PFinance’s «Include in totals» tick: a row with a plus counts in «Available» and in the reserve. A click switches it only in the dashboard, until it is opened again."
         ],
         [
          "Total incomplete",
          "If a currency has no exchange rate, a warning with the affected rows appears under the total. Add a rate for that currency in the app: “More → Extra currencies”."
         ]
        ]
       },
       {
        "k": "charts",
        "t": "Charts and trends",
        "items": [
         [
          "Trends — income/expenses",
          "Lines of income and expenses by month with their moving average. “Months averaged” sets how many months are smoothed. The current, unfinished month is a pale dashed line."
         ],
         [
          "Income by category",
          "Separate lines for the three largest income categories by month."
         ],
         [
          "Cumulative cash flow",
          "How the running total of income minus expenses changes over time. Click the “Accounts” title to open it."
         ],
         [
          "Waterfall",
          "Click the title of the “Income (total)” card to open the waterfall: how much each item adds or takes away."
         ],
         [
          "Projection",
          "Click the “Trends — Income/Expense” title to open it. Continues the usual change of recent months; single unusual months do not tilt it. Horizon sets how far ahead, the trend window how many recent months are used. It is a guide, not a promise."
         ],
         [
          "Income and expenses by category",
          "Income is shown as a ring and expenses as bars: the total and the monthly average. At the top you see what share of expenses was paid in cash and what share by card. Clicking an expense category filters the whole dashboard by it and opens its subcategories; “← Back” returns."
         ],
         [
          "Expenses by subcategory",
          "A radar chart of the largest expense subcategories. It appears when there are at least three; hover to see the exact amount."
         ],
         [
          "Tooltips",
          "Hover over any point or bar to see exact amounts."
         ]
        ]
       },
       {
        "k": "spend",
        "t": "Spending analysis",
        "items": [
         [
          "Largest expenses",
          "The 10 largest transactions in the period. Click the title of the “Expense (total)” card to open this block and the outliers; on a phone they are always in the “Spending” tab. Clicking a row filters the dashboard by that transaction’s category and subcategory and takes you to the transaction table."
         ],
         [
          "Category outliers",
          "Transactions at least three times the average of their category. The category needs at least 3 transactions."
         ],
         [
          "Recurring expenses",
          "Payments with the same category, subcategory and amount in at least two months: subscriptions, rent, insurance. Their share of all expenses is shown. Click the “Expense by category” title to open them."
         ]
        ]
       },
       {
        "k": "goals",
        "t": "Budgets and goals",
        "items": [
         [
          "Monthly budgets",
          "Next to the expenses-by-category chart: what is spent and the limit for the years and months chosen in the filters; with no period chosen, for the current month. Over several months or a year the limits add up. Exceeded budgets are red. The account, category and note filters do not affect them. Limits for the whole year stand below on their own, with the spending since the start of the year; when a whole year is chosen, they are part of the main rows. Limits are set in the PFinance app."
         ],
         [
          "Actual / Target",
          "Compares actual income and expenses with targets. The income and expense targets equal the sums of the monthly income and expense budgets in PFinance. “M” shows the average month, “Y” a year: 12 months, or as many as the filter has. When a target is set, the actual amount includes only categories with a budget (with an overall budget, all expenses); categories with a yearly limit are left out."
         ],
         [
          "Financial goal",
          "Goals are set in the PFinance app (“Accounts”, target icon). If you have several, switch between them with the tabs at the top of the card. The dashboard shows progress, what is left, how much to put aside each month, whether you are on track for the date, your average pace over 3 months and when you will reach the goal at that pace."
         ]
        ]
       },
       {
        "k": "tx",
        "t": "Transactions",
        "items": [
         [
          "Table",
          "Income and expenses for the current filters: date, type, account, category, subcategory, amount, note. The latest 10 are shown at first; “Show all” expands the list. Transfers are not in the table; you find them in the calendar."
         ],
         [
          "One-click filter",
          "Clicking an account, category, subcategory or note filters the whole dashboard by it. Click again to clear."
         ]
        ]
       },
       {
        "k": "calendar",
        "t": "Calendar",
        "items": [
         [
          "Daily view",
          "A dot in the corner of a day means it has transactions; a red one means expenses only. Click a day to see its transactions and its totals on the right."
         ],
         [
          "Navigation",
          "Arrows move between months, clicking the month name switches to the year view, the dot button returns to today."
         ]
        ]
       },
       {
        "k": "phone",
        "t": "On a phone",
        "items": [
         [
          "Bottom bar",
          "Overview, Spending, Trends, Accounts, More. Each tab shows its part of the dashboard."
         ],
         [
          "“More” tab",
          "The header buttons in the same groups, plus Calendar, Transactions, the guide and Settings."
         ],
         [
          "Month and arrows",
          "The Month/Year switch and the ‹ › arrows above the cards change the period quickly."
         ],
         [
          "Filters",
          "Open from the bottom as a panel. Close with “Close” or by tapping outside."
         ]
        ]
       },
       {
        "k": "data",
        "t": "Data and privacy",
        "items": [
         [
          "PFinance app",
          "Records are kept in the app on your phone. On a computer with a wide screen the PFinance site opens this dashboard by itself. The code to connect: “More → Dashboard” in the app."
         ],
         [
          "Where data lives",
          "Only in this browser on this device. Sync keeps a copy in the PFinance cloud. After “Disconnect” in the app no records stay on this computer. The dashboard itself only goes online for exchange rates and its own settings."
         ],
         [
          "Another browser or device",
          "Connect it with a new code from the app (“More → Dashboard”): the data and your dashboard settings appear there by themselves."
         ],
         [
          "Settings",
          "Theme, currency, filters, opened blocks, chart sliders and everything in the settings panel are saved by themselves in your PFinance account and open on every connected computer. Whether amounts are blurred right now is remembered only by this browser. Language, budgets and goals always follow the app."
         ],
         [
          "Privacy mode",
          "The P key blurs all amounts on screen and shows them again (see “Settings”)."
         ]
        ]
       }
      ]
     },
     "de": {
      "title": "So nutzt du das Dashboard",
      "sub": "Ausführliche Anleitung zu allen Bereichen",
      "close": "Schließen",
      "toc": "Inhalt",
      "quick": "Schnellstart",
      "quickSteps": [
       "Erfasse Buchungen in der PFinance-App auf dem Handy und verbinde diesen Computer mit einem Code („Mehr → Dashboard“): Das Dashboard zeigt dieselben Buchungen, Konten, Budgets und Ziele und aktualisiert sich selbst.",
       "Wähle in den Filtern unter den Karten einen Zeitraum: dieser Monat, letzte 3 Monate, ein Jahr. Ohne Filter siehst du alle Daten.",
       "Lies die Karten oben, die Diagramme darunter und die Transaktionstabelle. Ein Klick auf Balken oder Zeile filtert sofort."
      ],
      "sections": [
       {
        "k": "start",
        "t": "Daten aus PFinance",
        "items": [
         [
          "Woher die Daten kommen",
          "Das Dashboard zeigt die Daten der PFinance-App, die in diesem Browser gespeichert sind. Importieren ist nicht nötig: Sobald eine Buchung in der App hinzugefügt oder geändert wird, aktualisiert sich das Dashboard selbst."
         ],
         [
          "Synchronisierung",
          "Ist in der App die Synchronisierung an („Mehr → Synchronisierung“), holt das Dashboard während der Nutzung Änderungen von anderen Geräten, genau wie die App. Eine eigene Anmeldung im Dashboard ist nicht nötig."
         ],
         [
          "Buchung hinzufügen oder ändern",
          "Das Dashboard zeigt die Daten nur an. Buchungen fügst du in der PFinance-App auf dem Handy hinzu, dort änderst und löschst du sie auch."
         ]
        ]
       },
       {
        "k": "header",
        "t": "Kopfzeile und Tasten",
        "items": [
         [
          "Tastengruppen",
          "Die Tasten unter dem Logo bilden Gruppen mit größerem Abstand dazwischen: Kalender, Währung, Ansicht (Design, Vollbild, Einstellungen), Anleitung."
         ],
         [
          "Anleitung (Fragezeichen)",
          "Öffnet diese Anleitung. Neben dem Logo steht das Datum der letzten Buchung („Stand vom“)."
         ],
         [
          "Wechselkurse",
          "Die Wechselkurse übernimmt das Dashboard aus PFinance („Mehr → Weitere Währungen“), daher stimmen die Beträge mit der App überein; in der App aktualisierte Kurse übernimmt es von selbst. Ein Online-Kurs wird nur für eine Währung genutzt, für die die App keinen Kurs hat."
         ],
         [
          "Kalender",
          "Buchungen nach Tagen."
         ],
         [
          "Sprache",
          "Immer dieselbe wie in der PFinance-App („Mehr → Sprache“) und ändert sich mit ihr. Sie bestimmt alle Beschriftungen sowie Datums- und Zahlenformat."
         ],
         [
          "Währung",
          "Jede Währung der PFinance-App. Alle Beträge werden zu den Kursen der App in die gewählte Währung umgerechnet, oder zum Online-Kurs, wenn die App dafür keinen hat."
         ],
         [
          "Design",
          "Wechselt zwischen dunkel und hell. Die Wahl wird gespeichert."
         ],
         [
          "Vollbild",
          "Zeigt das Dashboard bildschirmfüllend. Die Taste F macht dasselbe."
         ],
         [
          "Einstellungen (Schieberegler)",
          "Öffnet das Einstellungsfenster (siehe „Einstellungen“)."
         ]
        ]
       },
       {
        "k": "settings",
        "t": "Einstellungen",
        "items": [
         [
          "Öffnen",
          "Die Taste mit den Schiebereglern unter dem Logo, auf dem Handy der Tab „Mehr“ → „Einstellungen“. Links im Fenster steht die Liste der Bereiche. Änderungen gelten und werden sofort gespeichert, eine eigene „Speichern“-Taste gibt es nicht."
         ],
         [
          "Karten & Konten",
          "Welche Konten rechts als Bankkarten erscheinen, in welcher Reihenfolge, mit welchem Namen, Untertitel und Design (8 Vorlagen oder eigene Farben). Der Kartensaldo ergibt sich aus den Kontobewegungen in PFinance. Weicht die Kontowährung von der Dashboard-Währung ab, zeigt die große Zahl den Saldo in Kontowährung, darunter in Dashboard-Währung."
         ],
         [
          "Ersparnisse",
          "Die Karte «Ersparnisse» erscheint, sobald Sie Sparkonten auswählen (standardmäßig keine; «Standard wiederherstellen» setzt die Auswahl zurück) oder ein Wort oder einen Tag angeben (mehrere mit Komma, z. B. gespart, #sparen). Der Schalter «Karte anzeigen» blendet sie aus."
         ],
         [
          "Betragsanzeige",
          "0, 1 oder 2 Nachkommastellen und Kurzform großer Beträge (ab 10 000: 12,3 Tsd., 1,25 Mio.). Diagrammachsen zeigen immer ganze Zahlen."
         ],
         [
          "Privatsphäre-Modus",
          "Verwischt alle Beträge, praktisch, wenn du den Bildschirm zeigst. Einschalten hier, mit der Taste P oder automatisch beim Öffnen („Beim Öffnen einschalten“). Solange er an ist, ist ein Hinweis auf dem Bildschirm zu sehen."
         ]
        ]
       },
       {
        "k": "filters",
        "t": "Filter und Zeitraum",
        "items": [
         [
          "Wo die Filter sind",
          "Am Computer steht das Filterfeld unter den Hauptkarten. Scrollst du weiter, erscheint oben eine Leiste mit den gewählten Filtern: ✕ entfernt einen, „Zurücksetzen“ alle, und „Filter“ öffnet das Feld. Schließen per Klick daneben, erneut mit „Filter“ oder mit Esc."
         ],
         [
          "Schnellzeiträume",
          "Dieser Monat, Letzte 3 Mon., Seit Jahresbeginn, Letztes Jahr. Ein Klick setzt Jahr und Monate. Im Januar und Februar ist „Letzte 3 Mon.“ nicht verfügbar, weil es zwei Jahre umfasst. Alle Daten zeigt wieder „Zurücksetzen“."
         ],
         [
          "Jahr und Monate",
          "Ein Klick wählt ein Jahr oder einen Monat. Für mehrere hintereinander drücke auf den ersten und ziehe mit der Maus bis zum letzten. Karten und Diagramme rechnen mit dem gewählten Zeitraum, Kontostände sind immer aktuell."
         ],
         [
          "Konto, Kategorie, Unterkategorie",
          "Grenzen die Daten auf ein Konto oder einen Posten ein. Die Unterkategorien hängen von der Kategorie ab."
         ],
         [
          "Notiz enthält",
          "Sucht im Notiztext, zum Beispiel nach einem Geschäft."
         ],
         [
          "Zurücksetzen",
          "Setzt alle Filter zurück."
         ]
        ]
       },
       {
        "k": "kpi",
        "t": "Hauptkarten",
        "items": [
         [
          "Einnahmen (gesamt)",
          "Summe der Einnahmen im Zeitraum. Das Abzeichen vergleicht den Durchschnittsmonat dieses Jahres mit dem Vorjahr, einen gewählten Zeitraum mit denselben Monaten ein Jahr zuvor."
         ],
         [
          "Ausgaben (gesamt)",
          "Summe der Ausgaben und ihr Anteil am Einkommen."
         ],
         [
          "Saldo",
          "Einnahmen minus Ausgaben. Der Prozentsatz oben rechts ist der Anteil des Einkommens, der übrig blieb."
         ],
         [
          "Ersparnisse",
          "Wie viel Sie im gewählten Zeitraum zurückgelegt haben: Überweisungen auf die Sparkonten minus Überweisungen von ihnen, dazu Buchungen mit Ihrem Wort oder Tag in Notiz oder Beschreibung (markierte Ausgaben oder Überweisungen werden addiert, Einnahmen abgezogen). Der Prozentsatz ist der Anteil am Einkommen. Die Karte erscheint, sobald unter Einstellungen → Ersparnisse ein Konto, Wort oder Tag angegeben ist."
         ],
         [
          "Monatsdurchschnitt",
          "Durchschnittliche Einnahmen und Ausgaben pro Monat und pro Tag im Zeitraum. Der laufende, unvollständige Monat zählt nicht mit."
         ],
         [
          "Notgroschen",
          "Wie viele Monate das verfügbare Geld bei den durchschnittlichen Ausgaben im gewählten Jahr und in den gewählten Monaten reicht. Üblich sind 3–6 Monate."
         ]
        ]
       },
       {
        "k": "assets",
        "t": "Banken und Vermögen",
        "items": [
         [
          "Bankkarten",
          "Rechts neben den Hauptkarten: deine Karten- und Bankkonten und Kreditkarten aus PFinance mit Saldo in Kontowährung, durchschnittlichen monatlichen und täglichen Ein- und Ausgängen und einem Mini-Diagramm. Welche Konten und wie, legst du unter Einstellungen → Karten & Konten fest; es kann so viele Karten wie Konten geben. Ein als Karte gezeigtes Konto erscheint nicht noch einmal in der Liste «Konten», zählt aber zur Summe und zu „Verfügbar“. Der Prozentwert auf der Karte wird wie in der App berechnet. Das Zeichen in der Kartenecke zeigt wie in den Zeilen „In Summen einbeziehen“: «+» zählt, «−» nicht. Ein Klick auf eine Karte stapelt alle Karten oder klappt sie wieder aus."
         ],
         [
          "Konten",
          "Zeilen mit dem Betrag jeder Gruppe, wie im Tab „Konten“ der App. Konten mit gleichem Namen sind nummeriert: „Bargeld“, „Bargeld (2)“. Oben steht die Summe, darunter „Verfügbar“. Diese Beträge, die Gruppensummen und die Ziele stehen in der gewählten Währung, jedes Konto in seiner eigenen. Die Summe umfasst alle Konten, auch die in PFinance ausgeblendeten (sie haben keine Zeile). „Verfügbar“ ist die „Summe“ der App: nur Konten mit „In Summen einbeziehen“. Das Zeichen rechts in der Zeile zeigt diese Einstellung: «+» zählt, «−» nicht. Ein Klick auf das Zeichen (in der Zeile oder auf der Karte) schaltet es nur im Dashboard um, zum Ausprobieren; beim nächsten Öffnen folgen die Zeichen wieder der App. Der Prozentwert neben einer Zeile wie in der App: Anteil an den Aktiva, bei negativem Konto an den Passiva; Konten außerhalb der Summen haben keinen. Der Pfeil neben dem Titel klappt die Karte ein, ein Klick auf den Titel zeigt das Diagramm. Eine Kryptowährung zeigt ihren Wert in der gewählten Währung und den Gewinn, wenn in der App steht, wie viel dafür bezahlt wurde."
         ],
         [
          "Schalter „Verfügbar“",
          "Plus oder Minus neben einer Zeile zeigt das PFinance-Häkchen «In Summen einbeziehen»: Eine Zeile mit Plus zählt zu «Verfügbar» und zur Reserve. Ein Klick schaltet es nur im Dashboard um, bis zum nächsten Öffnen."
         ],
         [
          "Summe unvollständig",
          "Fehlt für eine Währung der Kurs, erscheint unter der Summe ein Hinweis mit den betroffenen Zeilen. Trage in der App einen Kurs für diese Währung ein: „Mehr → Weitere Währungen“."
         ]
        ]
       },
       {
        "k": "charts",
        "t": "Diagramme und Trends",
        "items": [
         [
          "Trends — Einnahmen/Ausgaben",
          "Linien der Einnahmen und Ausgaben pro Monat mit gleitendem Mittelwert. „Monate im Mittel“ legt fest, über wie viele Monate geglättet wird. Der laufende, unvollständige Monat ist blass gestrichelt."
         ],
         [
          "Einnahmen nach Kategorie",
          "Eigene Linien für die drei größten Einnahmekategorien pro Monat."
         ],
         [
          "Kumulierter Cashflow",
          "Wie sich die laufende Summe aus Einnahmen minus Ausgaben entwickelt. Öffnet sich per Klick auf den Titel „Konten“."
         ],
         [
          "Wasserfall",
          "Ein Klick auf den Titel der Karte „Einnahmen (gesamt)“ öffnet den Wasserfall: wie viel jeder Posten hinzufügt oder abzieht."
         ],
         [
          "Prognose",
          "Öffnet sich per Klick auf den Titel „Trends — Einnahmen/Ausgaben“. Setzt die übliche Veränderung der letzten Monate fort; einzelne ungewöhnliche Monate verzerren sie nicht. Horizont = wie weit voraus, Trend-Fenster = wie viele Monate als Basis. Nur zur Orientierung."
         ],
         [
          "Einnahmen und Ausgaben nach Kategorie",
          "Einnahmen stehen als Ring, Ausgaben als Balken: Summe und Monatsdurchschnitt. Oben siehst du, welcher Anteil der Ausgaben bar und welcher mit Karte bezahlt wurde. Ein Klick auf eine Ausgabenkategorie filtert das ganze Dashboard danach und öffnet ihre Unterkategorien, „← Zurück“ kehrt zurück."
         ],
         [
          "Ausgaben nach Unterkategorien",
          "Ein Netzdiagramm der größten Unterkategorien der Ausgaben. Es erscheint ab drei Unterkategorien; den genauen Betrag siehst du beim Überfahren mit der Maus."
         ],
         [
          "Tooltips",
          "Mit der Maus über Punkt oder Balken fahren, um genaue Beträge zu sehen."
         ]
        ]
       },
       {
        "k": "spend",
        "t": "Ausgabenanalyse",
        "items": [
         [
          "Größte Ausgaben",
          "Die 10 größten Buchungen im Zeitraum. Diesen Block und die auffälligen Posten öffnet ein Klick auf den Titel der Karte „Ausgaben (gesamt)“; auf dem Handy stehen sie immer im Tab „Ausgaben“. Ein Klick auf eine Zeile filtert das Dashboard nach Kategorie und Unterkategorie dieser Buchung und führt zur Transaktionstabelle."
         ],
         [
          "Auffällige Posten",
          "Buchungen, die mindestens dreimal so hoch sind wie der Durchschnitt ihrer Kategorie. Nötig sind mindestens 3 Buchungen in der Kategorie."
         ],
         [
          "Wiederkehrende Ausgaben",
          "Zahlungen mit gleicher Kategorie, Unterkategorie und gleichem Betrag in mindestens zwei Monaten: Abos, Miete, Versicherung. Ihr Anteil an allen Ausgaben wird gezeigt. Sie öffnen sich per Klick auf den Titel „Ausgaben nach Kategorie“."
         ]
        ]
       },
       {
        "k": "goals",
        "t": "Budgets und Ziele",
        "items": [
         [
          "Monatsbudgets",
          "Neben dem Diagramm Ausgaben nach Kategorie: was ausgegeben wurde und das Limit für die in den Filtern gewählten Jahre und Monate; ohne gewählten Zeitraum für den aktuellen Monat. Bei mehreren Monaten oder einem Jahr werden die Limits addiert. Überschrittene Budgets sind rot. Die Filter für Konto, Kategorie und Notiz wirken sich nicht darauf aus. Limits für das ganze Jahr stehen darunter getrennt, mit den Ausgaben seit Jahresbeginn; ist ein ganzes Jahr gewählt, gehören sie zu den normalen Zeilen. Die Limits legst du in der PFinance-App fest."
         ],
         [
          "Ist / Ziel",
          "Vergleicht tatsächliche Einnahmen und Ausgaben mit Zielen. Einnahmen- und Ausgabenziel sind die Summen der Monatsbudgets für Einnahmen und Ausgaben in PFinance. „M“ zeigt den Durchschnittsmonat, „J“ ein Jahr: 12 Monate oder so viele, wie im Filter gewählt sind. Ist ein Ziel gesetzt, zählen beim Ist nur Kategorien mit Budget (bei einem Gesamtbudget alle Ausgaben); Kategorien mit Jahreslimit zählen nicht mit."
         ],
         [
          "Finanzziel",
          "Ziele legst du in der PFinance-App fest („Konten“, Zielscheiben-Symbol). Mehrere Ziele wechselst du über die Tabs oben in der Karte. Das Dashboard zeigt Fortschritt, Rest, die nötige monatliche Sparrate, ob du im Plan liegst, dein Durchschnittstempo der letzten 3 Monate und wann du das Ziel in diesem Tempo erreichst."
         ]
        ]
       },
       {
        "k": "tx",
        "t": "Transaktionen",
        "items": [
         [
          "Tabelle",
          "Einnahmen und Ausgaben der aktuellen Filter: Datum, Typ, Konto, Kategorie, Unterkategorie, Betrag, Notiz. Zuerst stehen die letzten 10 da, „Alle anzeigen“ klappt die Liste auf. Überweisungen stehen nicht in der Tabelle, sondern im Kalender."
         ],
         [
          "Filter per Klick",
          "Ein Klick auf Konto, Kategorie, Unterkategorie oder Notiz filtert das ganze Dashboard danach. Erneuter Klick hebt den Filter auf."
         ]
        ]
       },
       {
        "k": "calendar",
        "t": "Kalender",
        "items": [
         [
          "Tagesansicht",
          "Ein Punkt in der Ecke eines Tages bedeutet, dass es Buchungen gibt; ein roter: nur Ausgaben. Ein Klick auf den Tag zeigt rechts seine Buchungen und Summen."
         ],
         [
          "Navigation",
          "Pfeile blättern die Monate, Klick auf den Monatsnamen zeigt das Jahr, die Taste mit Punkt springt zu heute."
         ]
        ]
       },
       {
        "k": "phone",
        "t": "Auf dem Handy",
        "items": [
         [
          "Untere Leiste",
          "Übersicht, Ausgaben, Trends, Konten, Mehr. Jeder Tab zeigt seinen Teil des Dashboards."
         ],
         [
          "Tab „Mehr“",
          "Die Tasten der Kopfzeile in denselben Gruppen sowie Kalender, Transaktionen, diese Anleitung und die Einstellungen."
         ],
         [
          "Monat und Pfeile",
          "Der Schalter Monat/Jahr und die Pfeile ‹ › über den Karten ändern den Zeitraum schnell."
         ],
         [
          "Filter",
          "Öffnen sich von unten als Feld. Schließen mit „Schließen“ oder Tippen daneben."
         ]
        ]
       },
       {
        "k": "data",
        "t": "Daten und Datenschutz",
        "items": [
         [
          "App PFinance",
          "Gebucht wird in der App auf dem Handy. Auf einem Computer mit breitem Bildschirm öffnet die PFinance-Seite von selbst dieses Dashboard. Den Code zum Verbinden zeigt „Mehr → Dashboard“ in der App."
         ],
         [
          "Wo die Daten liegen",
          "Nur in diesem Browser auf diesem Gerät. Die Synchronisierung legt eine Kopie in der PFinance-Cloud ab. Nach „Trennen“ in der App bleiben auf diesem Computer keine Buchungen. Das Dashboard selbst geht nur für Wechselkurse und die eigenen Einstellungen online."
         ],
         [
          "Anderer Browser oder Gerät",
          "Verbinde es mit einem neuen Code aus der App („Mehr → Dashboard“): Die Daten und deine Dashboard-Einstellungen erscheinen dort von selbst."
         ],
         [
          "Einstellungen",
          "Design, Währung, Filter, geöffnete Blöcke, Diagrammregler und alles aus dem Einstellungsfenster werden von selbst in deinem PFinance-Konto gespeichert und erscheinen auf jedem verbundenen Computer. Ob Beträge gerade verwischt sind, merkt sich nur dieser Browser. Sprache, Budgets und Ziele sind immer wie in der App."
         ],
         [
          "Privatsphäre-Modus",
          "Die Taste P verwischt alle Beträge auf dem Bildschirm und zeigt sie wieder (siehe „Einstellungen“)."
         ]
        ]
       }
      ]
     },
     "pl": {
      "title": "Jak korzystać z dashboardu",
      "sub": "Szczegółowy przewodnik po każdej sekcji",
      "close": "Zamknij",
      "toc": "Spis treści",
      "quick": "Szybki start",
      "quickSteps": [
       "Dodawaj zapisy w aplikacji PFinance na telefonie i połącz ten komputer kodem („Więcej → Pulpit”): pulpit pokazuje te same zapisy, konta, budżety i cele i odświeża się sam.",
       "Wybierz okres w filtrach pod kartami: ten miesiąc, ostatnie 3 miesiące, rok. Bez filtrów widać wszystkie dane.",
       "Czytaj karty u góry, wykresy poniżej i tabelę transakcji. Kliknięcie słupka lub wiersza od razu filtruje dane."
      ],
      "sections": [
       {
        "k": "start",
        "t": "Dane z PFinance",
        "items": [
         [
          "Skąd są dane",
          "Pulpit pokazuje dane aplikacji PFinance zapisane w tej przeglądarce. Nic nie trzeba importować: gdy tylko zapis zostanie dodany lub zmieniony w aplikacji, pulpit odświeży się sam."
         ],
         [
          "Synchronizacja",
          "Jeśli w aplikacji włączona jest synchronizacja („Więcej → Synchronizacja”), pulpit podczas pracy pobiera zmiany z innych urządzeń tak samo jak aplikacja. Osobne logowanie w pulpicie nie jest potrzebne."
         ],
         [
          "Dodaj lub zmień zapis",
          "Pulpit tylko pokazuje dane. Dodawaj, zmieniaj i usuwaj zapisy w aplikacji PFinance na telefonie."
         ]
        ]
       },
       {
        "k": "header",
        "t": "Nagłówek i przyciski",
        "items": [
         [
          "Grupy przycisków",
          "Przyciski pod logo tworzą grupy z większym odstępem między nimi: kalendarz, waluta, widok (motyw, pełny ekran, ustawienia), przewodnik."
         ],
         [
          "Instrukcja (znak zapytania)",
          "Otwiera ten przewodnik. Obok logo jest data ostatniej transakcji („stan na”)."
         ],
         [
          "Kursy walut",
          "Kursy walut dashboard bierze z PFinance („Więcej → Dodatkowe waluty”), więc kwoty zgadzają się z aplikacją, a kursy zaktualizowane w aplikacji przejmuje sam. Kurs online jest używany tylko dla waluty, dla której aplikacja nie ma kursu."
         ],
         [
          "Kalendarz",
          "Transakcje według dni."
         ],
         [
          "Język",
          "Zawsze ten sam co w aplikacji PFinance („Więcej → Język”) i zmienia się razem z nim. Od niego zależą wszystkie napisy oraz format dat i liczb."
         ],
         [
          "Waluta",
          "Dowolna waluta aplikacji PFinance. Wszystkie kwoty są przeliczane na wybraną walutę po kursach z aplikacji, a jeśli aplikacja nie ma kursu, po kursie online."
         ],
         [
          "Motyw",
          "Przełącza między ciemnym a jasnym. Wybór jest zapamiętywany."
         ],
         [
          "Pełny ekran",
          "Rozciąga dashboard na cały ekran. Klawisz F robi to samo."
         ],
         [
          "Ustawienia (suwaki)",
          "Otwiera panel ustawień (zob. „Ustawienia”)."
         ]
        ]
       },
       {
        "k": "settings",
        "t": "Ustawienia",
        "items": [
         [
          "Jak otworzyć",
          "Przycisk z suwakami pod logo; na telefonie karta „Więcej” → „Ustawienia”. Lista sekcji jest po lewej stronie panelu. Zmiany są stosowane i zapisywane od razu; nie ma osobnego przycisku „Zapisz”."
         ],
         [
          "Karty i konta",
          "Które konta pojawiają się jako karty bankowe po prawej, w jakiej kolejności, z jaką nazwą, podpisem i wyglądem (8 gotowych wzorów lub własne kolory). Saldo karty pochodzi z ruchów na koncie w PFinance. Jeśli waluta konta różni się od waluty dashboardu, duża liczba to saldo w walucie konta, a poniżej w walucie dashboardu."
         ],
         [
          "Oszczędności",
          "Karta «Oszczędności» pojawi się, gdy wybierzesz konta oszczędnościowe (domyślnie żadne; «Przywróć domyślne» resetuje wybór) lub podasz słowo albo tag (kilka oddziel przecinkami, np. odłożone, #oszczędności). Przełącznik «Pokaż kartę» ją ukrywa."
         ],
         [
          "Wyświetlanie kwot",
          "0, 1 lub 2 miejsca po przecinku i skracanie dużych kwot (od 10 000: 12,3 tys., 1,25 mln). Osie wykresów zawsze używają liczb całkowitych."
         ],
         [
          "Tryb prywatności",
          "Rozmywa wszystkie kwoty, przydatne, gdy pokazujesz ekran innym. Włącz go tutaj, klawiszem P lub automatycznie przy otwarciu dashboardu („Włączaj przy otwarciu dashboardu”). Gdy jest włączony, na ekranie widać znacznik."
         ]
        ]
       },
       {
        "k": "filters",
        "t": "Filtry i okres",
        "items": [
         [
          "Gdzie są filtry",
          "Na komputerze panel filtrów jest pod głównymi kartami. Gdy przewiniesz niżej, u góry pojawia się pasek z wybranymi filtrami: ✕ usuwa jeden, „Wyczyść” wszystkie, a „Filtry” otwiera panel. Zamknij go kliknięciem poza nim, ponownie przyciskiem „Filtry” lub klawiszem Esc."
         ],
         [
          "Szybkie okresy",
          "Ten miesiąc, Ostatnie 3 mies., Od początku roku, Poprzedni rok. Jedno kliknięcie ustawia rok i miesiące. W styczniu i lutym „Ostatnie 3 mies.” są niedostępne, bo obejmują dwa lata. Wszystkie dane przywraca „Wyczyść”."
         ],
         [
          "Rok i miesiące",
          "Kliknięcie wybiera jeden rok lub miesiąc. Aby wybrać kilka po kolei, naciśnij pierwszy i przeciągnij myszą do ostatniego. Karty i wykresy używają wybranego okresu, a salda kont są zawsze bieżące."
         ],
         [
          "Konto, kategoria, podkategoria",
          "Zawężają dane do jednego konta lub pozycji. Lista podkategorii zależy od wybranej kategorii."
         ],
         [
          "Notatka zawiera",
          "Szuka w tekście notatki, np. nazwy sklepu."
         ],
         [
          "Wyczyść",
          "Przywraca wszystkie filtry do wartości domyślnych."
         ]
        ]
       },
       {
        "k": "kpi",
        "t": "Główne karty",
        "items": [
         [
          "Przychody (razem)",
          "Łączny przychód za okres. Plakietka w rogu porównuje średni miesiąc tego roku z poprzednim rokiem, a wybrany okres z tymi samymi miesiącami rok wcześniej."
         ],
         [
          "Wydatki (razem)",
          "Łączne wydatki za okres i ich udział w przychodach."
         ],
         [
          "Saldo",
          "Przychody minus wydatki. Procent w prawym górnym rogu to część przychodów, która została."
         ],
         [
          "Oszczędności",
          "Ile odłożono w wybranym okresie: przelewy na konta oszczędnościowe minus przelewy z nich oraz zapisy z Twoim słowem lub tagiem w notatce lub opisie (oznaczony wydatek lub przelew jest dodawany, przychód odejmowany). Procent to udział w przychodach. Karta pojawia się, gdy w Ustawienia → Oszczędności wybrano konto albo podano słowo lub tag."
         ],
         [
          "Średnie miesięczne",
          "Średni przychód i średni wydatek na miesiąc i na dzień w wybranym okresie. Niezakończony bieżący miesiąc nie jest liczony."
         ],
         [
          "Poduszka finansowa",
          "Na ile miesięcy wystarczą dostępne pieniądze przy średnich wydatkach z wybranego roku i miesięcy. Typowy cel to 3–6 miesięcy."
         ]
        ]
       },
       {
        "k": "assets",
        "t": "Banki i aktywa",
        "items": [
         [
          "Karty bankowe",
          "Na prawo od głównych kart: twoje konta kartowe i bankowe i karty kredytowe z PFinance z saldem w walucie konta, średnimi miesięcznymi i dziennymi wpływami i wydatkami oraz mini wykresem. Które konta i jak, ustawisz w Ustawienia → Karty i konta; kart może być tyle, ile kont. Konto pokazane jako karta nie powtarza się na liście Kont, ale wlicza się do sumy i „Dostępne”. Procent na karcie liczy się tak jak w aplikacji. Znak w rogu karty, jak w wierszach, pokazuje „Uwzględniaj w sumach”: «+» wlicza się, «−» nie. Kliknięcie karty składa wszystkie karty w stos lub rozkłada je z powrotem."
         ],
         [
          "Konta",
          "Wiersze z kwotą w każdej grupie, jak w zakładce „Konta” aplikacji. Konta o tej samej nazwie mają numer: „Gotówka”, „Gotówka (2)”. Suma jest u góry, a pod nią „Dostępne”. Te kwoty, sumy grup i cele są w wybranej walucie, a każde konto w swojej. Suma to wszystkie konta, także ukryte w PFinance (nie mają wiersza). „Dostępne” to „Razem” z aplikacji: tylko konta z opcją „Uwzględniaj w sumach”. Znak po prawej w wierszu pokazuje tę opcję: «+» wlicza się, «−» nie. Kliknięcie znaku (w wierszu lub na karcie) przełącza go tylko w panelu, do eksperymentów; przy następnym otwarciu panelu znaki znów są jak w aplikacji. Procent obok wiersza jak w aplikacji: udział w aktywach, a dla konta na minusie w pasywach; konta poza sumami go nie mają. Strzałka obok tytułu zwija kartę; kliknięcie tytułu pokazuje wykres. Kryptowaluta pokazuje wartość w wybranej walucie oraz zysk, jeśli w aplikacji podano, ile za nią zapłacono."
         ],
         [
          "Przełącznik „Dostępne”",
          "Plus lub minus przy wierszu pokazuje znacznik «Uwzględniaj w sumach» z PFinance: wiersz z plusem wlicza się do «Dostępne» i do rezerwy. Kliknięcie przełącza go tylko w panelu, do następnego otwarcia."
         ],
         [
          "Suma niepełna",
          "Jeśli dla waluty brak kursu, pod sumą pojawia się ostrzeżenie z wierszami, których dotyczy. Dodaj kurs tej waluty w aplikacji: „Więcej → Dodatkowe waluty”."
         ]
        ]
       },
       {
        "k": "charts",
        "t": "Wykresy i trendy",
        "items": [
         [
          "Trendy — przychody/wydatki",
          "Linie przychodów i wydatków według miesięcy oraz ich średnia krocząca. „Miesięcy w średniej” określa, ile miesięcy jest wygładzanych. Bieżący, niepełny miesiąc to blada linia przerywana."
         ],
         [
          "Przychody według kategorii",
          "Osobne linie dla trzech największych kategorii przychodów w miesiącach."
         ],
         [
          "Skumulowany przepływ pieniężny",
          "Jak w czasie zmienia się bieżąca suma przychodów minus wydatków. Otwiera się kliknięciem tytułu „Konta”."
         ],
         [
          "Kaskada",
          "Kliknięcie tytułu karty „Przychody (razem)” otwiera kaskadę: ile każda pozycja dodaje lub zabiera."
         ],
         [
          "Prognoza",
          "Otwiera się kliknięciem tytułu „Trendy — przychody/wydatki”. Przedłuża zwykłą zmianę z ostatnich miesięcy; pojedyncze nietypowe miesiące jej nie zmieniają. Horyzont określa, jak daleko w przód, okno trendu, ile ostatnich miesięcy jest używanych. To wskazówka, nie obietnica."
         ],
         [
          "Przychody i wydatki według kategorii",
          "Przychody pokazuje pierścień, wydatki słupki: suma i średnia miesięczna. U góry widać, jaką część wydatków zapłacono gotówką, a jaką kartą. Kliknięcie kategorii wydatków filtruje według niej cały dashboard i otwiera jej podkategorie; „← Wstecz” wraca."
         ],
         [
          "Wydatki według podkategorii",
          "Wykres radarowy największych podkategorii wydatków. Pojawia się, gdy są co najmniej trzy; dokładną kwotę widać po najechaniu myszą."
         ],
         [
          "Podpowiedzi",
          "Najedź na dowolny punkt lub słupek, aby zobaczyć dokładne kwoty."
         ]
        ]
       },
       {
        "k": "spend",
        "t": "Analiza wydatków",
        "items": [
         [
          "Największe wydatki",
          "10 największych transakcji w okresie. Ten blok i odstające transakcje otwiera kliknięcie tytułu karty „Wydatki (razem)”; na telefonie są zawsze w zakładce „Wydatki”. Kliknięcie wiersza filtruje dashboard według kategorii i podkategorii tej transakcji i przenosi do tabeli transakcji."
         ],
         [
          "Odstające w kategoriach",
          "Transakcje co najmniej trzy razy większe od średniej swojej kategorii. Kategoria potrzebuje co najmniej 3 transakcji."
         ],
         [
          "Wydatki cykliczne",
          "Płatności z tą samą kategorią, podkategorią i kwotą w co najmniej dwóch miesiącach: subskrypcje, czynsz, ubezpieczenia. Pokazywany jest ich udział we wszystkich wydatkach. Otwierają się kliknięciem tytułu „Wydatki według kategorii”."
         ]
        ]
       },
       {
        "k": "goals",
        "t": "Budżety i cele",
        "items": [
         [
          "Budżety miesięczne",
          "Obok wykresu wydatków według kategorii: ile wydano i jaki jest limit za lata i miesiące wybrane w filtrach; bez wybranego okresu za bieżący miesiąc. Przy kilku miesiącach lub roku limity się sumują. Przekroczone budżety są czerwone. Filtry konta, kategorii i notatki na nie nie wpływają. Limity na cały rok stoją niżej osobno, z wydatkami od początku roku, a gdy wybrano cały rok, wchodzą do zwykłych wierszy. Limity ustawia się w aplikacji PFinance."
         ],
         [
          "Faktycznie / Cel",
          "Porównuje faktyczne przychody i wydatki z celami. Cele przychodów i wydatków równają się sumom miesięcznych budżetów przychodów i wydatków w PFinance. „M” pokazuje średni miesiąc, „R” rok: 12 miesięcy lub tyle, ile wybrano w filtrze. Gdy cel jest ustawiony, do wartości faktycznej wchodzą tylko kategorie z budżetem (przy budżecie ogólnym wszystkie wydatki); kategorie z limitem rocznym nie są liczone."
         ],
         [
          "Cel finansowy",
          "Cele ustawia się w aplikacji PFinance („Konta”, ikona tarczy). Jeśli jest ich kilka, przełączaj się między nimi zakładkami u góry karty. Pulpit pokazuje postęp, ile zostało, ile odkładać co miesiąc, czy zdążysz na czas, twoje średnie tempo z 3 miesięcy i kiedy przy tym tempie osiągniesz cel."
         ]
        ]
       },
       {
        "k": "tx",
        "t": "Transakcje",
        "items": [
         [
          "Tabela",
          "Przychody i wydatki dla bieżących filtrów: data, typ, konto, kategoria, podkategoria, kwota, notatka. Najpierw widać 10 ostatnich; „Pokaż wszystko” rozwija listę. Przelewów nie ma w tabeli, są w kalendarzu."
         ],
         [
          "Filtr jednym kliknięciem",
          "Kliknięcie konta, kategorii, podkategorii lub notatki filtruje według nich cały dashboard. Kliknij ponownie, aby wyczyścić."
         ]
        ]
       },
       {
        "k": "calendar",
        "t": "Kalendarz",
        "items": [
         [
          "Widok dzienny",
          "Kropka w rogu dnia oznacza, że są transakcje; czerwona — tylko wydatki. Kliknij dzień, aby po prawej zobaczyć jego transakcje i sumy."
         ],
         [
          "Nawigacja",
          "Strzałki przechodzą między miesiącami, kliknięcie nazwy miesiąca przełącza na widok roku, przycisk z kropką wraca do dziś."
         ]
        ]
       },
       {
        "k": "phone",
        "t": "Na telefonie",
        "items": [
         [
          "Dolny pasek",
          "Przegląd, Wydatki, Trendy, Konta, Więcej. Każda karta pokazuje swoją część dashboardu."
         ],
         [
          "Karta „Więcej”",
          "Przyciski nagłówka w tych samych grupach oraz Kalendarz, Transakcje, przewodnik i Ustawienia."
         ],
         [
          "Miesiąc i strzałki",
          "Przełącznik Miesiąc/Rok i strzałki ‹ › nad kartami szybko zmieniają okres."
         ],
         [
          "Filtry",
          "Otwierają się od dołu jako panel. Zamknij przyciskiem „Zamknij” lub stuknięciem poza nim."
         ]
        ]
       },
       {
        "k": "data",
        "t": "Dane i prywatność",
        "items": [
         [
          "Aplikacja PFinance",
          "Zapisy prowadzi się w aplikacji na telefonie. Na komputerze z szerokim ekranem strona PFinance sama otwiera ten pulpit. Kod do połączenia: „Więcej → Pulpit” w aplikacji."
         ],
         [
          "Gdzie są dane",
          "Tylko w tej przeglądarce na tym urządzeniu. Synchronizacja trzyma kopię w chmurze PFinance. Po „Odłącz” w aplikacji na tym komputerze nie zostają żadne zapisy. Sam pulpit łączy się z siecią tylko po kursy walut i własne ustawienia."
         ],
         [
          "Inna przeglądarka lub urządzenie",
          "Połącz ją nowym kodem z aplikacji („Więcej → Pulpit”): dane i twoje ustawienia pulpitu pojawią się tam same."
         ],
         [
          "Ustawienia",
          "Motyw, waluta, filtry, otwarte bloki, suwaki wykresów i wszystko w panelu ustawień zapisują się same na twoim koncie PFinance i otwierają się na każdym połączonym komputerze. To, czy kwoty są teraz rozmyte, pamięta tylko ta przeglądarka. Język, budżety i cele są zawsze takie jak w aplikacji."
         ],
         [
          "Tryb prywatności",
          "Klawisz P rozmywa wszystkie kwoty na ekranie i pokazuje je z powrotem (zob. „Ustawienia”)."
         ]
        ]
       }
      ]
     },
     "es": {
      "title": "Cómo usar el panel",
      "sub": "Guía detallada de cada sección",
      "close": "Cerrar",
      "toc": "Contenido",
      "quick": "Inicio rápido",
      "quickSteps": [
       "Añade registros en la app PFinance del móvil y conecta este ordenador con un código («Más → Panel»): el panel muestra los mismos registros, cuentas, presupuestos y objetivos y se actualiza solo.",
       "Elige un periodo en los filtros debajo de las tarjetas: este mes, los últimos 3 meses, un año. Sin filtros ves todos los datos.",
       "Lee las tarjetas de arriba, los gráficos de abajo y la tabla de transacciones. Al hacer clic en una barra o una fila, los datos se filtran al instante."
      ],
      "sections": [
       {
        "k": "start",
        "t": "Datos de PFinance",
        "items": [
         [
          "De dónde salen los datos",
          "El panel muestra los datos de la app PFinance guardados en este navegador. No hace falta importar nada: en cuanto se añade o cambia un registro en la app, el panel se actualiza solo."
         ],
         [
          "Sincronización",
          "Si la sincronización está activada en la app («Más → Sincronización»), el panel recoge los cambios de otros dispositivos mientras está abierto, igual que la app. No hace falta iniciar sesión aparte en el panel."
         ],
         [
          "Añadir o cambiar un registro",
          "El panel solo muestra los datos. Añade, cambia y borra los registros en la app PFinance del móvil."
         ]
        ]
       },
       {
        "k": "header",
        "t": "Cabecera y botones",
        "items": [
         [
          "Grupos de botones",
          "Los botones bajo el logotipo forman grupos con más espacio entre ellos: calendario, moneda, vista (tema, pantalla completa, ajustes), guía."
         ],
         [
          "Guía (signo de interrogación)",
          "Abre esta guía. Junto al logotipo está la fecha de la última transacción («a fecha de»)."
         ],
         [
          "Tipos de cambio",
          "El panel toma los tipos de cambio de PFinance («Más → Monedas adicionales»), así que los importes coinciden con la app, y recoge solo los tipos actualizados en la app. Un tipo en línea solo se usa para una moneda que la app no tiene."
         ],
         [
          "Calendario",
          "Transacciones por día."
         ],
         [
          "Idioma",
          "Siempre el mismo que en la app PFinance («Más → Idioma») y cambia con él. Define todos los textos y el formato de fechas y números."
         ],
         [
          "Moneda",
          "Cualquier moneda de la app PFinance. Todos los importes se convierten a la moneda elegida con los tipos de la app, o con el tipo en línea si la app no lo tiene."
         ],
         [
          "Tema",
          "Cambia entre oscuro y claro. Tu elección se recuerda."
         ],
         [
          "Pantalla completa",
          "Amplía el panel a toda la pantalla. La tecla F hace lo mismo."
         ],
         [
          "Ajustes (controles deslizantes)",
          "Abre el panel de ajustes (ver «Ajustes»)."
         ]
        ]
       },
       {
        "k": "settings",
        "t": "Ajustes",
        "items": [
         [
          "Cómo abrirlo",
          "El botón de controles deslizantes bajo el logotipo; en el teléfono, la pestaña «Más» → «Ajustes». La lista de secciones está a la izquierda del panel. Los cambios se aplican y se guardan al instante; no hay un botón «Guardar» aparte."
         ],
         [
          "Tarjetas y cuentas",
          "Qué cuentas aparecen como tarjetas bancarias a la derecha, en qué orden, con qué nombre, subtítulo y diseño (8 predefinidos o tus propios colores). El saldo de la tarjeta sale de los movimientos de la cuenta en PFinance. Si la moneda de la cuenta difiere de la del panel, la cifra grande es el saldo en la moneda de la cuenta y debajo aparece en la moneda del panel."
         ],
         [
          "Ahorros",
          "La tarjeta «Ahorros» aparece en cuanto eliges las cuentas de ahorro (por defecto, ninguna; «Restablecer» deshace la elección) o indicas una palabra o etiqueta (varias separadas por comas, p. ej. ahorrado, #ahorro). El interruptor «Mostrar la tarjeta» la oculta."
         ],
         [
          "Formato de importes",
          "0, 1 o 2 decimales y abreviación de importes grandes (desde 10 000: 12,3 mil, 1,25 M). Los ejes de los gráficos siempre usan números enteros."
         ],
         [
          "Modo privado",
          "Difumina todos los importes, útil cuando enseñas la pantalla a otras personas. Actívalo aquí, con la tecla P o automáticamente al abrir el panel («Activar al abrir el panel»). Mientras está activo, se ve un indicador en pantalla."
         ]
        ]
       },
       {
        "k": "filters",
        "t": "Filtros y periodo",
        "items": [
         [
          "Dónde están los filtros",
          "En el ordenador, el panel de filtros está debajo de las tarjetas principales. Al desplazarte más abajo aparece arriba una barra con los filtros elegidos: ✕ quita uno, «Restablecer» todos y «Filtros» abre el panel. Ciérralo haciendo clic fuera, de nuevo con «Filtros» o con Esc."
         ],
         [
          "Periodos rápidos",
          "Este mes, Últimos 3 meses, En lo que va de año, Año pasado. Un clic fija el año y los meses. En enero y febrero «Últimos 3 meses» no está disponible porque abarca dos años. «Restablecer» vuelve a mostrar todos los datos."
         ],
         [
          "Año y meses",
          "Un clic elige un año o un mes. Para elegir varios seguidos, pulsa el primero y arrastra con el ratón hasta el último. Las tarjetas y los gráficos usan el periodo elegido; los saldos de las cuentas son siempre los actuales."
         ],
         [
          "Cuenta, categoría, subcategoría",
          "Limitan los datos a una cuenta o partida. La lista de subcategorías depende de la categoría elegida."
         ],
         [
          "La nota contiene",
          "Busca en el texto de la nota, por ejemplo el nombre de una tienda."
         ],
         [
          "Restablecer",
          "Devuelve todos los filtros a sus valores predeterminados."
         ]
        ]
       },
       {
        "k": "kpi",
        "t": "Tarjetas principales",
        "items": [
         [
          "Ingresos (total)",
          "Ingresos totales del periodo. La insignia de la esquina compara el mes medio de este año con el del año anterior, y un periodo elegido con los mismos meses de un año antes."
         ],
         [
          "Gastos (total)",
          "Gastos totales del periodo y su parte de los ingresos."
         ],
         [
          "Saldo",
          "Ingresos menos gastos. El porcentaje arriba a la derecha es la parte de los ingresos que quedó."
         ],
         [
          "Ahorros",
          "Cuánto apartaste en el período elegido: transferencias a las cuentas de ahorro menos transferencias desde ellas, más los registros con tu palabra o etiqueta en la nota o descripción (un gasto o transferencia marcado se suma, un ingreso se resta). El porcentaje es la parte de los ingresos. La tarjeta aparece cuando en Ajustes → Ahorros hay una cuenta, palabra o etiqueta."
         ],
         [
          "Promedios mensuales",
          "Ingreso medio y gasto medio por mes y por día en el periodo seleccionado. El mes en curso, aún incompleto, no cuenta."
         ],
         [
          "Fondo de emergencia",
          "Cuántos meses dura el dinero disponible con el gasto medio del año y los meses elegidos. Un objetivo habitual es de 3–6 meses."
         ]
        ]
       },
       {
        "k": "assets",
        "t": "Bancos y activos",
        "items": [
         [
          "Tarjetas bancarias",
          "A la derecha de las tarjetas principales: tus cuentas de tarjeta y bancarias y tarjetas de crédito de PFinance con saldo en la moneda de la cuenta, entradas y salidas medias mensuales y diarias y un minigráfico. Qué cuentas y cómo se elige en Ajustes → Tarjetas y cuentas; puede haber tantas tarjetas como cuentas. Una cuenta mostrada como tarjeta no se repite en la lista de Cuentas, pero cuenta en el total y en «Disponible». El porcentaje de la tarjeta se calcula como en la app. El signo en la esquina de la tarjeta, como en las filas, muestra «Incluir en los totales»: «+» cuenta, «−» no. Un clic en una tarjeta apila todas las tarjetas o las vuelve a desplegar."
         ],
         [
          "Cuentas",
          "Filas con el importe de cada grupo, como en la pestaña «Cuentas» de la app. Las cuentas con el mismo nombre van numeradas: «Efectivo», «Efectivo (2)». El total está arriba con «Disponible» debajo. Estos importes, los totales de los grupos y los objetivos se muestran en la moneda elegida; cada cuenta, en la suya. El total son todas las cuentas, también las ocultas en PFinance (no tienen fila). «Disponible» es el «Total» de la app: solo las cuentas con «Incluir en los totales». El signo a la derecha de la fila muestra esa opción: «+» cuenta, «−» no. Un clic en el signo (en la fila o en la tarjeta) lo cambia solo en el panel, para experimentar; la próxima vez que se abra el panel, los signos vuelven a ser como en la app. El porcentaje junto a una fila es como en la app: su parte de los activos, o de los pasivos si la cuenta es negativa; las cuentas fuera de los totales no lo tienen. La flecha junto al título contrae la tarjeta; al hacer clic en el título se muestra el gráfico. Una criptomoneda muestra su valor en la moneda elegida y su ganancia, si en la app consta cuánto se pagó por ella."
         ],
         [
          "Selector «Disponible»",
          "El más o el menos junto a una fila muestra la casilla «Incluir en totales» de PFinance: una fila con más cuenta en «Disponible» y en la reserva. Un clic la cambia solo en el panel, hasta que se vuelva a abrir."
         ],
         [
          "Total incompleto",
          "Si una moneda no tiene tipo de cambio, bajo el total aparece un aviso con las filas afectadas. Añade un tipo para esa moneda en la app: «Más → Monedas adicionales»."
         ]
        ]
       },
       {
        "k": "charts",
        "t": "Gráficos y tendencias",
        "items": [
         [
          "Tendencias — ingresos/gastos",
          "Líneas de ingresos y gastos por mes con su media móvil. «Meses en la media» define cuántos meses se suavizan. El mes en curso, aún incompleto, es una línea discontinua tenue."
         ],
         [
          "Ingresos por categoría",
          "Líneas separadas para las tres mayores categorías de ingresos por mes."
         ],
         [
          "Flujo de caja acumulado",
          "Cómo cambia con el tiempo el total acumulado de ingresos menos gastos. Se abre con un clic en el título «Cuentas»."
         ],
         [
          "Cascada",
          "Un clic en el título de la tarjeta «Ingresos (total)» abre la cascada: cuánto añade o quita cada partida."
         ],
         [
          "Proyección",
          "Se abre con un clic en el título «Tendencias — ingresos/gastos». Prolonga el cambio habitual de los últimos meses; los meses inusuales sueltos no lo alteran. El horizonte define hasta dónde y la ventana de tendencia cuántos meses recientes se usan. Es una guía, no una promesa."
         ],
         [
          "Ingresos y gastos por categoría",
          "Los ingresos se muestran como anillo y los gastos como barras: total y promedio mensual. Arriba ves qué parte de los gastos se pagó en efectivo y cuál con tarjeta. Un clic en una categoría de gastos filtra todo el panel por ella y abre sus subcategorías; «← Atrás» vuelve."
         ],
         [
          "Gastos por subcategoría",
          "Un gráfico de radar con las mayores subcategorías de gastos. Aparece cuando hay al menos tres; pasa el ratón para ver el importe exacto."
         ],
         [
          "Información emergente",
          "Pasa el cursor por cualquier punto o barra para ver los importes exactos."
         ]
        ]
       },
       {
        "k": "spend",
        "t": "Análisis de gastos",
        "items": [
         [
          "Mayores gastos",
          "Las 10 mayores transacciones del periodo. Este bloque y los valores atípicos se abren con un clic en el título de la tarjeta «Gastos (total)»; en el teléfono están siempre en la pestaña «Gastos». Un clic en una fila filtra el panel por la categoría y subcategoría de esa transacción y te lleva a la tabla de transacciones."
         ],
         [
          "Valores atípicos por categoría",
          "Transacciones de al menos tres veces la media de su categoría. La categoría necesita al menos 3 transacciones."
         ],
         [
          "Gastos recurrentes",
          "Pagos con la misma categoría, subcategoría e importe en al menos dos meses: suscripciones, alquiler, seguros. Se muestra su parte del total de gastos. Se abren con un clic en el título «Gastos por categoría»."
         ]
        ]
       },
       {
        "k": "goals",
        "t": "Presupuestos y objetivos",
        "items": [
         [
          "Presupuestos mensuales",
          "Junto al gráfico de gastos por categoría: lo gastado y el límite de los años y meses elegidos en los filtros; sin un período elegido, del mes actual. Con varios meses o un año, los límites se suman. Los presupuestos superados se muestran en rojo. Los filtros de cuenta, categoría y nota no les afectan. Los límites para todo el año aparecen debajo aparte, con lo gastado desde el inicio del año; si se elige un año completo, forman parte de las filas normales. Los límites se definen en la app PFinance."
         ],
         [
          "Real / Objetivo",
          "Compara los ingresos y gastos reales con los objetivos. Los objetivos de ingresos y gastos son las sumas de los presupuestos mensuales de ingresos y gastos en PFinance. «M» muestra el mes medio, «A» un año: 12 meses o los que haya en el filtro. Si hay objetivo, lo real incluye solo las categorías con presupuesto (con un presupuesto general, todos los gastos); las categorías con límite anual no cuentan."
         ],
         [
          "Objetivo financiero",
          "Los objetivos se fijan en la app PFinance («Cuentas», icono de diana). Si tienes varios, cambia entre ellos con las pestañas de la parte superior de la tarjeta. El panel muestra el progreso, lo que falta, cuánto apartar cada mes, si llegarás a la fecha, tu ritmo medio de 3 meses y cuándo alcanzarás el objetivo a ese ritmo."
         ]
        ]
       },
       {
        "k": "tx",
        "t": "Transacciones",
        "items": [
         [
          "Tabla",
          "Ingresos y gastos de los filtros actuales: fecha, tipo, cuenta, categoría, subcategoría, importe, nota. Al principio se ven los 10 últimos; «Mostrar todo» despliega la lista. Las transferencias no están en la tabla, sino en el calendario."
         ],
         [
          "Filtro con un clic",
          "Un clic en una cuenta, categoría, subcategoría o nota filtra todo el panel por ella. Vuelve a hacer clic para quitarlo."
         ]
        ]
       },
       {
        "k": "calendar",
        "t": "Calendario",
        "items": [
         [
          "Vista diaria",
          "Un punto en la esquina de un día indica que hay transacciones; si es rojo, solo gastos. Haz clic en un día para ver a la derecha sus transacciones y totales."
         ],
         [
          "Navegación",
          "Las flechas pasan de un mes a otro, al hacer clic en el nombre del mes se cambia a la vista anual y el botón del punto vuelve a hoy."
         ]
        ]
       },
       {
        "k": "phone",
        "t": "En el teléfono",
        "items": [
         [
          "Barra inferior",
          "Resumen, Gastos, Tendencias, Cuentas, Más. Cada pestaña muestra su parte del panel."
         ],
         [
          "Pestaña «Más»",
          "Los botones de la cabecera en los mismos grupos, además de Calendario, Transacciones, la guía y Ajustes."
         ],
         [
          "Mes y flechas",
          "El selector Mes/Año y las flechas ‹ › sobre las tarjetas cambian el periodo rápidamente."
         ],
         [
          "Filtros",
          "Se abren desde abajo como un panel. Ciérralos con «Cerrar» o tocando fuera."
         ]
        ]
       },
       {
        "k": "data",
        "t": "Datos y privacidad",
        "items": [
         [
          "App PFinance",
          "Los registros se llevan en la app del móvil. En un ordenador con pantalla ancha, el sitio de PFinance abre este panel por sí solo. El código para conectar: «Más → Panel» en la app."
         ],
         [
          "Dónde están los datos",
          "Solo en este navegador y en este dispositivo. La sincronización guarda una copia en la nube de PFinance. Tras «Desconectar» en la app no queda ningún registro en este ordenador. El panel solo se conecta a la red para los tipos de cambio y sus propios ajustes."
         ],
         [
          "Otro navegador o dispositivo",
          "Conéctalo con un código nuevo de la app («Más → Panel»): los datos y tus ajustes del panel aparecen allí solos."
         ],
         [
          "Ajustes",
          "El tema, la moneda, los filtros, los bloques abiertos, los controles de los gráficos y todo lo del panel de ajustes se guardan solos en tu cuenta de PFinance y se abren en cada ordenador conectado. Si los importes están difuminados ahora, solo lo recuerda este navegador. El idioma, los presupuestos y los objetivos son siempre los de la app."
         ],
         [
          "Modo privado",
          "La tecla P difumina todos los importes de la pantalla y los vuelve a mostrar (ver «Ajustes»)."
         ]
        ]
       }
      ]
     },
     "fr": {
      "title": "Comment utiliser le tableau de bord",
      "sub": "Guide détaillé de chaque section",
      "close": "Fermer",
      "toc": "Sommaire",
      "quick": "Démarrage rapide",
      "quickSteps": [
       "Ajoute les opérations dans l’application PFinance sur ton téléphone et connecte cet ordinateur avec un code (« Plus → Tableau de bord ») : le tableau de bord affiche les mêmes opérations, comptes, budgets et objectifs et se met à jour tout seul.",
       "Choisissez une période dans les filtres sous les cartes : ce mois-ci, les 3 derniers mois, une année. Sans filtre, vous voyez toutes les données.",
       "Lisez les cartes en haut, les graphiques en dessous et le tableau des transactions. Un clic sur une barre ou une ligne filtre aussitôt les données."
      ],
      "sections": [
       {
        "k": "start",
        "t": "Données de PFinance",
        "items": [
         [
          "D’où viennent les données",
          "Le tableau de bord affiche les données de l’application PFinance enregistrées dans ce navigateur. Rien à importer : dès qu’une opération est ajoutée ou modifiée dans l’application, le tableau de bord se met à jour tout seul."
         ],
         [
          "Synchronisation",
          "Si la synchronisation est activée dans l’application (« Plus → Synchronisation »), le tableau de bord récupère les changements des autres appareils pendant qu’il est ouvert, comme l’application. Aucune connexion séparée n’est nécessaire."
         ],
         [
          "Ajouter ou modifier une opération",
          "Le tableau de bord ne fait qu’afficher les données. Ajoute, modifie et supprime les opérations dans l’application PFinance sur ton téléphone."
         ]
        ]
       },
       {
        "k": "header",
        "t": "En-tête et boutons",
        "items": [
         [
          "Groupes de boutons",
          "Les boutons sous le logo forment des groupes séparés par un espace plus large : calendrier, devise, affichage (thème, plein écran, paramètres), guide."
         ],
         [
          "Guide (point d’interrogation)",
          "Ouvre ce guide. À côté du logo figure la date de la dernière transaction (« au »)."
         ],
         [
          "Taux de change",
          "Le tableau de bord prend les taux de change dans PFinance (« Plus → Devises supplémentaires »), les montants correspondent donc à l’application, et il reprend tout seul les taux mis à jour dans l’application. Un taux en ligne ne sert que pour une devise sans taux dans l’application."
         ],
         [
          "Calendrier",
          "Transactions par jour."
         ],
         [
          "Langue",
          "Toujours la même que dans l’application PFinance (« Plus → Langue ») et change avec elle. Elle fixe tous les libellés ainsi que le format des dates et des nombres."
         ],
         [
          "Devise",
          "N’importe quelle devise de l’application PFinance. Tous les montants sont convertis dans la devise choisie aux taux de l’application, ou au taux en ligne si l’application n’en a pas."
         ],
         [
          "Thème",
          "Bascule entre sombre et clair. Votre choix est mémorisé."
         ],
         [
          "Plein écran",
          "Affiche le tableau de bord sur tout l’écran. La touche F fait de même."
         ],
         [
          "Paramètres (curseurs)",
          "Ouvre le panneau des paramètres (voir « Paramètres »)."
         ]
        ]
       },
       {
        "k": "settings",
        "t": "Paramètres",
        "items": [
         [
          "Comment l’ouvrir",
          "Le bouton à curseurs sous le logo ; sur téléphone, l’onglet « Plus » → « Paramètres ». La liste des sections est à gauche du panneau. Les modifications s’appliquent et s’enregistrent immédiatement ; il n’y a pas de bouton « Enregistrer » séparé."
         ],
         [
          "Cartes et comptes",
          "Quels comptes apparaissent comme cartes bancaires à droite, dans quel ordre, avec quel nom, sous-titre et design (8 modèles ou vos propres couleurs). Le solde de la carte provient des mouvements du compte dans PFinance. Si la devise du compte diffère de celle du tableau de bord, le grand chiffre est le solde dans la devise du compte, avec la devise du tableau de bord en dessous."
         ],
         [
          "Épargne",
          "La carte « Épargne » apparaît dès que vous choisissez les comptes d’épargne (aucun par défaut ; « Rétablir par défaut » annule le choix) ou indiquez un mot ou un tag (plusieurs séparés par des virgules, p. ex. épargné, #épargne). L’interrupteur « Afficher la carte » la masque."
         ],
         [
          "Affichage des montants",
          "0, 1 ou 2 décimales et abréviation des grands montants (à partir de 10 000 : 12,3 k, 1,25 M). Les axes des graphiques utilisent toujours des nombres entiers."
         ],
         [
          "Mode confidentialité",
          "Floute tous les montants, pratique quand vous montrez l’écran à d’autres. Activez-le ici, avec la touche P ou automatiquement à l’ouverture du tableau de bord (« Activer à l’ouverture du tableau de bord »). Tant qu’il est actif, un repère est visible à l’écran."
         ]
        ]
       },
       {
        "k": "filters",
        "t": "Filtres et période",
        "items": [
         [
          "Où sont les filtres",
          "Sur ordinateur, le panneau des filtres se trouve sous les cartes principales. Quand vous faites défiler plus bas, une barre avec les filtres choisis apparaît en haut : ✕ en retire un, « Réinitialiser » les retire tous et « Filtres » ouvre le panneau. Fermez-le en cliquant à l’extérieur, de nouveau avec « Filtres » ou avec Échap."
         ],
         [
          "Périodes rapides",
          "Ce mois-ci, 3 derniers mois, Depuis le début de l’année, Année dernière. Un clic règle l’année et les mois. En janvier et février, « 3 derniers mois » n’est pas disponible, car la période couvre deux années. « Réinitialiser » réaffiche toutes les données."
         ],
         [
          "Année et mois",
          "Un clic choisit une année ou un mois. Pour en choisir plusieurs à la suite, appuyez sur le premier et faites glisser la souris jusqu’au dernier. Les cartes et les graphiques utilisent la période choisie ; les soldes des comptes sont toujours actuels."
         ],
         [
          "Compte, catégorie, sous-catégorie",
          "Restreignent les données à un compte ou un poste. La liste des sous-catégories dépend de la catégorie choisie."
         ],
         [
          "La note contient",
          "Recherche dans le texte de la note, par exemple le nom d’un magasin."
         ],
         [
          "Réinitialiser",
          "Remet tous les filtres à leurs valeurs par défaut."
         ]
        ]
       },
       {
        "k": "kpi",
        "t": "Cartes principales",
        "items": [
         [
          "Revenus (total)",
          "Revenus totaux de la période. Le badge dans le coin compare le mois moyen de cette année avec celui de l’année précédente, et une période choisie avec les mêmes mois un an plus tôt."
         ],
         [
          "Dépenses (total)",
          "Dépenses totales de la période et leur part des revenus."
         ],
         [
          "Solde",
          "Revenus moins dépenses. Le pourcentage en haut à droite est la part des revenus restante."
         ],
         [
          "Épargne",
          "Combien vous avez mis de côté sur la période choisie : virements vers les comptes d’épargne moins virements depuis eux, plus les opérations avec votre mot ou tag dans la note ou la description (une dépense ou un virement marqué est ajouté, un revenu soustrait). Le pourcentage est la part du revenu. La carte apparaît dès qu’un compte, un mot ou un tag est indiqué dans Paramètres → Épargne."
         ],
         [
          "Moyennes mensuelles",
          "Revenu moyen et dépense moyenne par mois et par jour sur la période sélectionnée. Le mois en cours, incomplet, n’est pas compté."
         ],
         [
          "Épargne de précaution",
          "Combien de mois votre argent disponible tient avec les dépenses moyennes de l’année et des mois choisis. L’objectif courant est de 3 à 6 mois."
         ]
        ]
       },
       {
        "k": "assets",
        "t": "Banques et actifs",
        "items": [
         [
          "Cartes bancaires",
          "À droite des cartes principales : vos comptes carte et bancaires et cartes de crédit de PFinance avec solde dans la devise du compte, entrées et sorties moyennes mensuelles et quotidiennes et un mini-graphique. Les comptes affichés se règlent dans Paramètres → Cartes et comptes ; il peut y avoir autant de cartes que de comptes. Un compte affiché en carte n’est pas répété dans la liste des Comptes, mais il compte dans le total et le « Disponible ». Le pourcentage de la carte se calcule comme dans l’application. Le signe dans le coin de la carte, comme dans les lignes, montre « Inclure dans les totaux » : « + » compté, « − » non. Un clic sur une carte empile toutes les cartes ou les déplie."
         ],
         [
          "Comptes",
          "Lignes avec le montant de chaque groupe, comme dans l’onglet « Comptes » de l’application. Les comptes du même nom sont numérotés : « Espèces », « Espèces (2) ». Le total est en haut avec « Disponible » en dessous. Ces montants, les totaux des groupes et les objectifs sont dans la devise choisie, chaque compte dans la sienne. Le total regroupe tous les comptes, y compris ceux masqués dans PFinance (sans ligne). « Disponible » est le « Total » de l’application : seulement les comptes avec « Inclure dans les totaux ». Le signe à droite de la ligne montre ce réglage : « + » compté, « − » non. Un clic sur le signe (dans une ligne ou sur une carte) le change seulement dans le tableau de bord, pour essayer ; à la prochaine ouverture, les signes suivent de nouveau l’application. Le pourcentage à côté d’une ligne est calculé comme dans l’application : sa part des actifs, ou des passifs pour un compte négatif ; les comptes hors totaux n’en ont pas. La flèche à côté du titre replie la carte ; un clic sur le titre affiche le graphique. Une cryptomonnaie affiche sa valeur dans la devise choisie, et son gain si l’application sait combien elle a été payée."
         ],
         [
          "Interrupteur « Disponible »",
          "Le plus ou le moins à côté d’une ligne reflète la case « Inclure dans les totaux » de PFinance : une ligne avec un plus compte dans « Disponible » et dans la réserve. Un clic la change seulement dans le tableau de bord, jusqu’à la prochaine ouverture."
         ],
         [
          "Total incomplet",
          "Si une devise n’a pas de taux de change, un avertissement avec les lignes concernées apparaît sous le total. Ajoutez un taux pour cette devise dans l’application : « Plus → Devises supplémentaires »."
         ]
        ]
       },
       {
        "k": "charts",
        "t": "Graphiques et tendances",
        "items": [
         [
          "Tendances — revenus/dépenses",
          "Courbes des revenus et des dépenses par mois avec leur moyenne mobile. « Mois de la moyenne » définit combien de mois sont lissés. Le mois en cours, incomplet, est en pointillé pâle."
         ],
         [
          "Revenus par catégorie",
          "Courbes séparées pour les trois plus grandes catégories de revenus par mois."
         ],
         [
          "Flux de trésorerie cumulé",
          "Comment évolue dans le temps le cumul des revenus moins les dépenses. S’ouvre d’un clic sur le titre « Comptes »."
         ],
         [
          "Cascade",
          "Un clic sur le titre de la carte « Revenus (total) » ouvre la cascade : combien chaque poste ajoute ou retire."
         ],
         [
          "Projection",
          "S’ouvre d’un clic sur le titre « Tendances — revenus/dépenses ». Prolonge l’évolution habituelle des derniers mois ; quelques mois inhabituels ne la faussent pas. L’horizon fixe jusqu’où, la fenêtre de tendance combien de mois récents sont pris en compte. C’est un repère, pas une promesse."
         ],
         [
          "Revenus et dépenses par catégorie",
          "Les revenus sont affichés en anneau, les dépenses en barres : total et moyenne mensuelle. En haut, vous voyez quelle part des dépenses a été payée en espèces et quelle part par carte. Un clic sur une catégorie de dépenses filtre tout le tableau de bord sur elle et ouvre ses sous-catégories ; « ← Retour » revient en arrière."
         ],
         [
          "Dépenses par sous-catégorie",
          "Un graphique radar des plus grandes sous-catégories de dépenses. Il apparaît à partir de trois ; survolez-le pour voir le montant exact."
         ],
         [
          "Infobulles",
          "Survolez n’importe quel point ou barre pour voir les montants exacts."
         ]
        ]
       },
       {
        "k": "spend",
        "t": "Analyse des dépenses",
        "items": [
         [
          "Plus grosses dépenses",
          "Les 10 plus grosses transactions de la période. Un clic sur le titre de la carte « Dépenses (total) » ouvre ce bloc et les valeurs atypiques ; sur téléphone, ils sont toujours dans l’onglet « Dépenses ». Un clic sur une ligne filtre le tableau de bord sur la catégorie et la sous-catégorie de cette transaction et mène au tableau des transactions."
         ],
         [
          "Valeurs atypiques par catégorie",
          "Transactions d’au moins trois fois la moyenne de leur catégorie. La catégorie doit compter au moins 3 transactions."
         ],
         [
          "Dépenses récurrentes",
          "Paiements avec la même catégorie, sous-catégorie et le même montant sur au moins deux mois : abonnements, loyer, assurances. Leur part de toutes les dépenses est affichée. Elles s’ouvrent d’un clic sur le titre « Dépenses par catégorie »."
         ]
        ]
       },
       {
        "k": "goals",
        "t": "Budgets et objectifs",
        "items": [
         [
          "Budgets mensuels",
          "À côté du graphique des dépenses par catégorie : le montant dépensé et la limite pour les années et les mois choisis dans les filtres ; sans période choisie, pour le mois en cours. Sur plusieurs mois ou une année, les limites s’additionnent. Les budgets dépassés sont en rouge. Les filtres de compte, de catégorie et de note ne les modifient pas. Les limites pour toute l’année figurent en dessous à part, avec les dépenses depuis le début de l’année ; si une année entière est choisie, elles font partie des lignes normales. Les limites se définissent dans l’application PFinance."
         ],
         [
          "Réel / Objectif",
          "Compare les revenus et dépenses réels aux objectifs. Les objectifs de revenus et de dépenses sont égaux aux sommes des budgets mensuels de revenus et de dépenses dans PFinance. « M » affiche le mois moyen, « A » une année : 12 mois, ou autant que dans le filtre. Si un objectif est défini, le réel ne comprend que les catégories avec un budget (avec un budget global, toutes les dépenses) ; les catégories avec une limite annuelle ne comptent pas."
         ],
         [
          "Objectif financier",
          "Les objectifs se définissent dans l’application PFinance (« Comptes », icône de cible). S’il y en a plusieurs, passe de l’un à l’autre avec les onglets en haut de la carte. Le tableau de bord affiche la progression, ce qui reste, combien mettre de côté chaque mois, si tu es dans les temps, ton rythme moyen sur 3 mois et quand tu atteindras l’objectif à ce rythme."
         ]
        ]
       },
       {
        "k": "tx",
        "t": "Transactions",
        "items": [
         [
          "Tableau",
          "Revenus et dépenses des filtres actuels : date, type, compte, catégorie, sous-catégorie, montant, note. Les 10 derniers sont affichés au début ; « Tout afficher » déplie la liste. Les virements ne sont pas dans le tableau, mais dans le calendrier."
         ],
         [
          "Filtre en un clic",
          "Un clic sur un compte, une catégorie, une sous-catégorie ou une note filtre tout le tableau de bord sur cette valeur. Cliquez à nouveau pour l’effacer."
         ]
        ]
       },
       {
        "k": "calendar",
        "t": "Calendrier",
        "items": [
         [
          "Vue par jour",
          "Un point dans le coin d’un jour indique des transactions ; un point rouge, uniquement des dépenses. Cliquez sur un jour pour voir à droite ses transactions et ses totaux."
         ],
         [
          "Navigation",
          "Les flèches passent d’un mois à l’autre, un clic sur le nom du mois bascule vers la vue annuelle, le bouton à point revient à aujourd’hui."
         ]
        ]
       },
       {
        "k": "phone",
        "t": "Sur téléphone",
        "items": [
         [
          "Barre inférieure",
          "Aperçu, Dépenses, Tendances, Comptes, Plus. Chaque onglet affiche sa partie du tableau de bord."
         ],
         [
          "Onglet « Plus »",
          "Les boutons de l’en-tête dans les mêmes groupes, plus Calendrier, Transactions, le guide et Paramètres."
         ],
         [
          "Mois et flèches",
          "Le sélecteur Mois/Année et les flèches ‹ › au-dessus des cartes changent rapidement la période."
         ],
         [
          "Filtres",
          "S’ouvrent depuis le bas sous forme de panneau. Fermez avec « Fermer » ou en touchant à l’extérieur."
         ]
        ]
       },
       {
        "k": "data",
        "t": "Données et confidentialité",
        "items": [
         [
          "Application PFinance",
          "Les opérations se saisissent dans l’application sur le téléphone. Sur un ordinateur à grand écran, le site PFinance ouvre ce tableau de bord tout seul. Le code de connexion : « Plus → Tableau de bord » dans l’application."
         ],
         [
          "Où sont les données",
          "Uniquement dans ce navigateur sur cet appareil. La synchronisation garde une copie dans le cloud PFinance. Après « Déconnecter » dans l’application, aucune opération ne reste sur cet ordinateur. Le tableau de bord ne se connecte au réseau que pour les taux de change et ses propres paramètres."
         ],
         [
          "Autre navigateur ou appareil",
          "Connecte-le avec un nouveau code de l’application (« Plus → Tableau de bord ») : les données et tes paramètres du tableau de bord y apparaissent tout seuls."
         ],
         [
          "Paramètres",
          "Le thème, la devise, les filtres, les blocs ouverts, les curseurs des graphiques et tout le panneau des paramètres sont enregistrés tout seuls dans ton compte PFinance et s’ouvrent sur chaque ordinateur connecté. Seul ce navigateur retient si les montants sont floutés en ce moment. La langue, les budgets et les objectifs sont toujours ceux de l’application."
         ],
         [
          "Mode confidentialité",
          "La touche P floute tous les montants à l’écran et les réaffiche (voir « Paramètres »)."
         ]
        ]
       }
      ]
     },
     "it": {
      "title": "Come usare la dashboard",
      "sub": "Guida dettagliata a ogni sezione",
      "close": "Chiudi",
      "toc": "Indice",
      "quick": "Avvio rapido",
      "quickSteps": [
       "Aggiungi i movimenti nell’app PFinance sul telefono e collega questo computer con un codice («Altro → Dashboard»): la dashboard mostra gli stessi movimenti, conti, budget e obiettivi e si aggiorna da sola.",
       "Scegli un periodo nei filtri sotto le schede: questo mese, gli ultimi 3 mesi, un anno. Senza filtri vedi tutti i dati.",
       "Leggi le schede in alto, i grafici sotto e la tabella delle transazioni. Un clic su una barra o una riga filtra subito i dati."
      ],
      "sections": [
       {
        "k": "start",
        "t": "Dati da PFinance",
        "items": [
         [
          "Da dove vengono i dati",
          "La dashboard mostra i dati dell’app PFinance salvati in questo browser. Non serve importare nulla: appena un movimento viene aggiunto o modificato nell’app, la dashboard si aggiorna da sola."
         ],
         [
          "Sincronizzazione",
          "Se nell’app la sincronizzazione è attiva («Altro → Sincronizzazione»), la dashboard riceve le modifiche dagli altri dispositivi mentre è aperta, come l’app. Non serve un accesso separato nella dashboard."
         ],
         [
          "Aggiungere o modificare un movimento",
          "La dashboard mostra soltanto i dati. Aggiungi, modifica ed elimina i movimenti nell’app PFinance sul telefono."
         ]
        ]
       },
       {
        "k": "header",
        "t": "Intestazione e pulsanti",
        "items": [
         [
          "Gruppi di pulsanti",
          "I pulsanti sotto il logo formano gruppi con uno spazio maggiore tra loro: calendario, valuta, vista (tema, schermo intero, impostazioni), guida."
         ],
         [
          "Guida (punto interrogativo)",
          "Apre questa guida. Accanto al logo c’è la data dell’ultima transazione («al»)."
         ],
         [
          "Cambi",
          "La dashboard prende i cambi da PFinance («Altro → Valute aggiuntive»), quindi gli importi coincidono con l’app, e riprende da sola i cambi aggiornati nell’app. Un cambio online serve solo per una valuta che l’app non ha."
         ],
         [
          "Calendario",
          "Transazioni per giorno."
         ],
         [
          "Lingua",
          "Sempre la stessa dell’app PFinance («Altro → Lingua») e cambia con essa. Determina tutte le etichette e il formato di date e numeri."
         ],
         [
          "Valuta",
          "Qualsiasi valuta dell’app PFinance. Tutti gli importi vengono convertiti nella valuta scelta ai cambi dell’app, o al cambio online se l’app non ce l’ha."
         ],
         [
          "Tema",
          "Passa da scuro a chiaro. La scelta viene ricordata."
         ],
         [
          "Schermo intero",
          "Espande la dashboard a tutto lo schermo. Il tasto F fa lo stesso."
         ],
         [
          "Impostazioni (cursori)",
          "Apre il pannello delle impostazioni (vedi «Impostazioni»)."
         ]
        ]
       },
       {
        "k": "settings",
        "t": "Impostazioni",
        "items": [
         [
          "Come aprirle",
          "Il pulsante con i cursori sotto il logo; sul telefono, la scheda «Altro» → «Impostazioni». L’elenco delle sezioni è a sinistra del pannello. Le modifiche si applicano e si salvano subito; non c’è un pulsante «Salva» separato."
         ],
         [
          "Carte e conti",
          "Quali conti compaiono come carte bancarie a destra, in che ordine, con quale nome, sottotitolo e design (8 modelli o colori personalizzati). Il saldo della carta deriva dai movimenti del conto in PFinance. Se la valuta del conto è diversa da quella della dashboard, il numero grande è il saldo nella valuta del conto e sotto compare nella valuta della dashboard."
         ],
         [
          "Risparmi",
          "La scheda «Risparmi» appare appena scegli i conti di risparmio (nessuno per impostazione predefinita; «Ripristina predefiniti» annulla la scelta) o inserisci una parola o un tag (più voci separate da virgole, es. risparmiato, #risparmio). L’interruttore «Mostra la scheda» la nasconde."
         ],
         [
          "Visualizzazione importi",
          "0, 1 o 2 decimali e abbreviazione degli importi grandi (da 10.000: 12,3 mila, 1,25 Mln). Gli assi dei grafici usano sempre numeri interi."
         ],
         [
          "Modalità privacy",
          "Sfoca tutti gli importi, utile quando mostri lo schermo ad altri. Attivala qui, con il tasto P o automaticamente all’apertura della dashboard («Attiva all’apertura della dashboard»). Finché è attiva, sullo schermo è visibile un indicatore."
         ]
        ]
       },
       {
        "k": "filters",
        "t": "Filtri e periodo",
        "items": [
         [
          "Dove sono i filtri",
          "Sul computer il pannello dei filtri è sotto le schede principali. Scorrendo più in basso, in alto compare una barra con i filtri scelti: ✕ ne toglie uno, «Azzera» tutti e «Filtri» apre il pannello. Chiudilo facendo clic fuori, di nuovo con «Filtri» o con Esc."
         ],
         [
          "Periodi rapidi",
          "Questo mese, Ultimi 3 mesi, Da inizio anno, Anno scorso. Un clic imposta anno e mesi. A gennaio e febbraio «Ultimi 3 mesi» non è disponibile perché copre due anni. «Azzera» mostra di nuovo tutti i dati."
         ],
         [
          "Anno e mesi",
          "Un clic sceglie un anno o un mese. Per sceglierne più di uno di seguito, premi sul primo e trascina il mouse fino all’ultimo. Schede e grafici usano il periodo scelto; i saldi dei conti sono sempre quelli attuali."
         ],
         [
          "Conto, categoria, sottocategoria",
          "Restringono i dati a un conto o a una voce. L’elenco delle sottocategorie dipende dalla categoria scelta."
         ],
         [
          "La nota contiene",
          "Cerca nel testo della nota, per esempio il nome di un negozio."
         ],
         [
          "Azzera",
          "Riporta tutti i filtri ai valori predefiniti."
         ]
        ]
       },
       {
        "k": "kpi",
        "t": "Schede principali",
        "items": [
         [
          "Entrate (totale)",
          "Entrate totali del periodo. Il badge nell’angolo confronta il mese medio di quest’anno con quello dell’anno precedente, e un periodo scelto con gli stessi mesi di un anno prima."
         ],
         [
          "Uscite (totale)",
          "Uscite totali del periodo e la loro quota sulle entrate."
         ],
         [
          "Saldo",
          "Entrate meno uscite. La percentuale in alto a destra è la quota delle entrate rimasta."
         ],
         [
          "Risparmi",
          "Quanto hai messo da parte nel periodo scelto: trasferimenti verso i conti di risparmio meno trasferimenti da essi, più i movimenti con la tua parola o tag nella nota o descrizione (una spesa o un trasferimento marcato viene sommato, un’entrata sottratta). La percentuale è la quota sulle entrate. La scheda appare quando in Impostazioni → Risparmi c’è un conto, una parola o un tag."
         ],
         [
          "Medie mensili",
          "Entrata media e uscita media al mese e al giorno nel periodo selezionato. Il mese in corso, ancora incompleto, non viene contato."
         ],
         [
          "Fondo di emergenza",
          "Quanti mesi dura il denaro disponibile con la spesa media dell’anno e dei mesi scelti. Un obiettivo comune è 3–6 mesi."
         ]
        ]
       },
       {
        "k": "assets",
        "t": "Banche e attività",
        "items": [
         [
          "Carte bancarie",
          "A destra delle schede principali: i tuoi conti carta e bancari e carte di credito di PFinance con saldo nella valuta del conto, entrate e uscite medie mensili e giornaliere e un mini grafico. Quali conti mostrare si sceglie in Impostazioni → Carte e conti; le carte possono essere tante quanti i conti. Un conto mostrato come carta non si ripete nell’elenco dei Conti, ma conta nel totale e in «Disponibile». La percentuale sulla carta si calcola come nell’app. Il segno nell’angolo della carta, come nelle righe, mostra «Includi nei totali»: «+» conta, «−» no. Un clic su una carta impila tutte le carte o le espande di nuovo."
         ],
         [
          "Conti",
          "Righe con l’importo di ogni gruppo, come nella scheda «Conti» dell’app. I conti con lo stesso nome sono numerati: «Contanti», «Contanti (2)». Il totale è in alto con «Disponibile» sotto. Questi importi, i totali dei gruppi e gli obiettivi sono nella valuta scelta, ogni conto nella propria. Il totale comprende tutti i conti, anche quelli nascosti in PFinance (senza riga). «Disponibile» è il «Totale» dell’app: solo i conti con «Includi nei totali». Il segno a destra della riga mostra questa opzione: «+» conta, «−» no. Un clic sul segno (nella riga o sulla carta) lo cambia solo nella dashboard, per provare; alla prossima apertura i segni tornano come nell’app. La percentuale accanto a una riga è come nell’app: la quota delle attività, o delle passività per un conto negativo; i conti fuori dai totali non ce l’hanno. La freccia accanto al titolo comprime la scheda; un clic sul titolo mostra il grafico. Una criptovaluta mostra il suo valore nella valuta scelta e il guadagno, se nell’app è indicato quanto è stata pagata."
         ],
         [
          "Interruttore «Disponibile»",
          "Il più o il meno accanto a una riga mostra la spunta «Includi nei totali» di PFinance: una riga con il più conta in «Disponibile» e nella riserva. Un clic la cambia solo nella dashboard, fino alla prossima apertura."
         ],
         [
          "Totale incompleto",
          "Se una valuta non ha un cambio, sotto il totale compare un avviso con le righe interessate. Aggiungi un cambio per quella valuta nell’app: «Altro → Valute aggiuntive»."
         ]
        ]
       },
       {
        "k": "charts",
        "t": "Grafici e tendenze",
        "items": [
         [
          "Tendenze — entrate/uscite",
          "Linee di entrate e uscite per mese con la loro media mobile. «Mesi nella media» stabilisce quanti mesi vengono smussati. Il mese in corso, ancora incompleto, è una linea tratteggiata tenue."
         ],
         [
          "Entrate per categoria",
          "Linee separate per le tre maggiori categorie di entrate per mese."
         ],
         [
          "Flusso di cassa cumulato",
          "Come cambia nel tempo il totale progressivo di entrate meno uscite. Si apre con un clic sul titolo «Conti»."
         ],
         [
          "Cascata",
          "Un clic sul titolo della scheda «Entrate (totale)» apre la cascata: quanto aggiunge o toglie ogni voce."
         ],
         [
          "Previsione",
          "Si apre con un clic sul titolo «Tendenze — entrate/uscite». Prosegue la variazione abituale degli ultimi mesi; singoli mesi insoliti non la alterano. L’orizzonte indica quanto avanti, la finestra di tendenza quanti mesi recenti si usano. È un’indicazione, non una promessa."
         ],
         [
          "Entrate e uscite per categoria",
          "Le entrate sono mostrate ad anello, le uscite a barre: totale e media mensile. In alto vedi quale parte delle uscite è stata pagata in contanti e quale con carta. Un clic su una categoria di spesa filtra l’intera dashboard su di essa e apre le sue sottocategorie; «← Indietro» torna indietro."
         ],
         [
          "Uscite per sottocategoria",
          "Un grafico radar delle maggiori sottocategorie di spesa. Compare quando sono almeno tre; passa il mouse per vedere l’importo esatto."
         ],
         [
          "Suggerimenti",
          "Passa il cursore su qualsiasi punto o barra per vedere gli importi esatti."
         ]
        ]
       },
       {
        "k": "spend",
        "t": "Analisi delle spese",
        "items": [
         [
          "Spese maggiori",
          "Le 10 transazioni più grandi del periodo. Un clic sul titolo della scheda «Uscite (totale)» apre questo blocco e le anomalie; sul telefono sono sempre nella scheda «Spese». Un clic su una riga filtra la dashboard per categoria e sottocategoria di quella transazione e porta alla tabella delle transazioni."
         ],
         [
          "Anomalie per categoria",
          "Transazioni pari ad almeno tre volte la media della loro categoria. La categoria deve avere almeno 3 transazioni."
         ],
         [
          "Spese ricorrenti",
          "Pagamenti con stessa categoria, sottocategoria e importo in almeno due mesi: abbonamenti, affitto, assicurazioni. Viene mostrata la loro quota su tutte le spese. Si aprono con un clic sul titolo «Uscite per categoria»."
         ]
        ]
       },
       {
        "k": "goals",
        "t": "Budget e obiettivi",
        "items": [
         [
          "Budget mensili",
          "Accanto al grafico delle uscite per categoria: quanto è stato speso e il limite per gli anni e i mesi scelti nei filtri; senza un periodo scelto, per il mese corrente. Su più mesi o un anno i limiti si sommano. I budget superati sono in rosso. I filtri di conto, categoria e nota non li modificano. I limiti per tutto l’anno stanno sotto a parte, con le spese dall’inizio dell’anno; se si sceglie un anno intero, fanno parte delle righe normali. I limiti si impostano nell’app PFinance."
         ],
         [
          "Effettivo / Obiettivo",
          "Confronta entrate e uscite effettive con gli obiettivi. Gli obiettivi di entrata e di uscita sono le somme dei budget mensili di entrate e uscite in PFinance. «M» mostra il mese medio, «A» un anno: 12 mesi o quanti ne ha il filtro. Se c’è un obiettivo, l’effettivo comprende solo le categorie con un budget (con un budget generale, tutte le uscite); le categorie con limite annuale non contano."
         ],
         [
          "Obiettivo finanziario",
          "Gli obiettivi si impostano nell’app PFinance («Conti», icona del bersaglio). Se ne hai più di uno, passa dall’uno all’altro con le schede in alto. La dashboard mostra l’avanzamento, quanto manca, quanto mettere da parte ogni mese, se sei in linea con la data, il tuo ritmo medio su 3 mesi e quando raggiungerai l’obiettivo a quel ritmo."
         ]
        ]
       },
       {
        "k": "tx",
        "t": "Transazioni",
        "items": [
         [
          "Tabella",
          "Entrate e uscite per i filtri attuali: data, tipo, conto, categoria, sottocategoria, importo, nota. All’inizio si vedono le ultime 10; «Mostra tutto» espande l’elenco. I trasferimenti non sono nella tabella, ma nel calendario."
         ],
         [
          "Filtro con un clic",
          "Un clic su un conto, una categoria, una sottocategoria o una nota filtra l’intera dashboard su quel valore. Fai di nuovo clic per rimuoverlo."
         ]
        ]
       },
       {
        "k": "calendar",
        "t": "Calendario",
        "items": [
         [
          "Vista giornaliera",
          "Un punto nell’angolo di un giorno indica che ci sono transazioni; se è rosso, solo uscite. Fai clic su un giorno per vederne a destra transazioni e totali."
         ],
         [
          "Navigazione",
          "Le frecce passano da un mese all’altro, un clic sul nome del mese passa alla vista annuale, il pulsante con il punto torna a oggi."
         ]
        ]
       },
       {
        "k": "phone",
        "t": "Sul telefono",
        "items": [
         [
          "Barra inferiore",
          "Panoramica, Spese, Tendenze, Conti, Altro. Ogni scheda mostra la sua parte della dashboard."
         ],
         [
          "Scheda «Altro»",
          "I pulsanti dell’intestazione negli stessi gruppi, più Calendario, Transazioni, la guida e Impostazioni."
         ],
         [
          "Mese e frecce",
          "Il selettore Mese/Anno e le frecce ‹ › sopra le schede cambiano rapidamente il periodo."
         ],
         [
          "Filtri",
          "Si aprono dal basso come pannello. Chiudi con «Chiudi» o toccando fuori."
         ]
        ]
       },
       {
        "k": "data",
        "t": "Dati e privacy",
        "items": [
         [
          "App PFinance",
          "I movimenti si registrano nell’app sul telefono. Su un computer con schermo ampio il sito di PFinance apre da solo questa dashboard. Il codice per il collegamento: «Altro → Dashboard» nell’app."
         ],
         [
          "Dove sono i dati",
          "Solo in questo browser su questo dispositivo. La sincronizzazione conserva una copia nel cloud PFinance. Dopo «Scollega» nell’app su questo computer non resta alcun movimento. La dashboard si collega alla rete solo per i cambi valuta e le proprie impostazioni."
         ],
         [
          "Altro browser o dispositivo",
          "Collegalo con un nuovo codice dell’app («Altro → Dashboard»): i dati e le tue impostazioni della dashboard compaiono lì da soli."
         ],
         [
          "Impostazioni",
          "Tema, valuta, filtri, blocchi aperti, cursori dei grafici e tutto il pannello delle impostazioni si salvano da soli nel tuo account PFinance e si aprono su ogni computer collegato. Se gli importi sono sfocati in questo momento lo ricorda solo questo browser. Lingua, budget e obiettivi sono sempre quelli dell’app."
         ],
         [
          "Modalità privacy",
          "Il tasto P sfoca tutti gli importi sullo schermo e li mostra di nuovo (vedi «Impostazioni»)."
         ]
        ]
       }
      ]
     }
    };
    const GuideIcon = ({ k }) => React.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
        React.createElement("path", { d: GUIDE_ICONS[k] || GUIDE_ICONS.data }));
    function pfGuideFor(lang) {
        return GUIDE_TEXT[lang] || GUIDE_TEXT.uk;
    }
    function GuideDashboard({ isVisible, onClose, lang }) {
        const G = pfGuideFor(lang);
        const bodyRef = useRef(null);
        const [active, setActive] = useState(G.sections[0].k);
        useEffect(() => {
            if (!isVisible)
                return;
            const onKey = (e) => { if (e.key === 'Escape' && onClose)
                onClose(); };
            window.addEventListener('keydown', onKey);
            return () => window.removeEventListener('keydown', onKey);
        }, [isVisible, onClose]);
        useEffect(() => {
            if (!isVisible)
                return;
            const root = bodyRef.current;
            if (!root || typeof IntersectionObserver === 'undefined')
                return;
            const io = new IntersectionObserver((entries) => {
                const vis = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (vis.length)
                    setActive(vis[0].target.getAttribute('data-gk'));
            }, { rootMargin: '-20% 0px -65% 0px' });
            root.querySelectorAll('[data-gk]').forEach(el => io.observe(el));
            return () => io.disconnect();
        }, [isVisible, lang]);
        useEffect(() => {
            const btn = bodyRef.current && bodyRef.current.parentElement && bodyRef.current.parentElement.querySelector('.guide-toc-btn.is-active');
            const nav = btn && btn.parentElement;
            if (nav && nav.scrollWidth > nav.clientWidth + 1)
                nav.scrollTo({ left: btn.offsetLeft - (nav.clientWidth - btn.offsetWidth) / 2, behavior: 'smooth' });
        }, [active]);
        const goTo = (k) => {
            const el = bodyRef.current && bodyRef.current.querySelector(`[data-gk="${k}"]`);
            if (el)
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setActive(k);
        };
        return (React.createElement("div", { className: `cal-overlay guide-overlay${isVisible ? ' is-visible' : ''}`, "aria-hidden": !isVisible, onClick: (e) => { if (e.target === e.currentTarget && onClose)
                onClose(); } },
            isVisible && React.createElement("div", { className: "guide-dashboard", role: "dialog", "aria-modal": "true", "aria-label": G.title },
                React.createElement("div", { className: "car-head guide-head" },
                    React.createElement("div", { className: "car-head-title" },
                        React.createElement("span", { className: "car-head-icon guide-head-icon" },
                            React.createElement("svg", { className: "pf-logo guide-mark", viewBox: "0 0 120 120", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: PF_LOGO_DOTS } })),
                        React.createElement("div", { className: "cal-head-title" },
                            React.createElement("div", { className: "car-head-name" }, G.title),
                            React.createElement("div", { className: "cal-head-sub" }, G.sub))),
                    React.createElement("button", { type: "button", className: "car-close", onClick: onClose, "aria-label": G.close, title: G.close },
                        React.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.4", strokeLinecap: "round", "aria-hidden": "true" },
                            React.createElement("path", { d: "M6 6l12 12M18 6L6 18" })))),
                React.createElement("div", { className: "guide-layout" },
                    React.createElement("nav", { className: "guide-toc", "aria-label": G.toc },
                        React.createElement("div", { className: "guide-toc-title" }, G.toc),
                        G.sections.map(s => React.createElement("button", { key: s.k, type: "button", className: `guide-toc-btn${active === s.k ? ' is-active' : ''}`, onClick: () => goTo(s.k) },
                            React.createElement(GuideIcon, { k: s.k }),
                            React.createElement("span", null, s.t)))),
                    React.createElement("div", { className: "guide-body", ref: bodyRef },
                        React.createElement("section", { className: "guide-card guide-quick bg-zinc-900 rounded-2xl" },
                            React.createElement("h3", { className: "guide-h" }, G.quick),
                            React.createElement("ol", { className: "guide-steps" }, G.quickSteps.map((s, i) => React.createElement("li", { key: i },
                                React.createElement("span", { className: "guide-step-n" }, i + 1),
                                React.createElement("span", null, s))))),
                        G.sections.map(s => React.createElement("section", { key: s.k, className: "guide-card bg-zinc-900 rounded-2xl", "data-gk": s.k },
                            React.createElement("h3", { className: "guide-h" },
                                React.createElement("span", { className: "guide-h-icon" }, React.createElement(GuideIcon, { k: s.k })),
                                s.t),
                            React.createElement("dl", { className: "guide-list" }, s.items.map((it, i) => React.createElement("div", { key: i, className: "guide-item" },
                                React.createElement("dt", null, it[0]),
                                React.createElement("dd", null, it[1])))))))))));
    }
