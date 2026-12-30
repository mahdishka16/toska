/*
 * TOSKA — логика страницы: языки, меню, корзина, добавки и служебные окна.
 * Данные блюд и цены находятся в menu.js.
 */
(function () {
  "use strict";

  const MENU = window.TOSKA_MENU;
  if (!MENU || !Array.isArray(MENU.categories)) {
    console.error("TOSKA: не удалось загрузить menu.js");
    return;
  }

  const STORAGE_KEYS = {
    cart: "toska.cart.v1",
    lang: "toska.lang.v1"
  };
  const LANGS = ["ru", "ar", "he", "krk"];
  const MAX_QTY = 99;
  const OPEN_MINUTES = 9 * 60;   // 09:00
  const CLOSE_MINUTES = 21 * 60; // 21:00
  const TELEGRAM_USERNAME = "uznik_brugge";

  /* ─── Переводы интерфейса ─────────────────────────────────────────────── */

  const I18N = {
    ru: {
      metaTitle: "TOSKA — сирийский ресторан у мечети Фатих в Стамбуле",
      metaDesc: "TOSKA — учебный одностраничный сайт сирийского ресторана у мечети Фатих в Стамбуле. Меню, добавки и корзина. Сайт ничего не продаёт.",
      skip: "Перейти к меню",
      brandHome: "TOSKA — на главную",
      brandTop: "TOSKA — наверх",
      mainNav: "Основная навигация",
      navMenu: "Меню",
      navContacts: "Контакты",
      langLabel: "Язык сайта",
      cart: "Корзина",
      yourOrder: "Ваш заказ",
      closeCart: "Закрыть корзину",
      cartEmpty: "Корзина пока пуста. Добавьте что-нибудь из меню — и заказ сохранится даже после перезагрузки страницы.",
      total: "Итого",
      cartNote: "Онлайн-оплата не подключена: это учебный проект.",
      checkout: "Оформить заказ",
      logoAlt: "Логотип TOSKA",
      heroEyebrow: "Стамбул · район Фатих",
      heroTagline: "Сирийский ресторан у мечети Фатих",
      heroSub: "Сирийские дюрюмы, хрустящая курица и домашние бёреки. Каждый день с 9:00 до 21:00.",
      ctaMenu: "Открыть меню",
      ctaMap: "Как добраться",
      heroHours: "Ежедневно 09:00–21:00",
      heroPlace: "Фатих, Стамбул",
      scroll: "К меню",
      menuEyebrow: "Меню",
      menuTitle: "Выбирайте, что по душе",
      menuLead: "Все блюда и цены собраны в одном месте. А сырный соус, острый соус или дополнительное мясо можно добавить при выборе блюда.",
      extrasLabel: "Добавки к блюдам",
      catNavLabel: "Категории меню",
      visitEyebrow: "Как нас найти",
      visitTitle: "У мечети Фатих",
      visitLead: "Наш сирийский ресторан находится рядом с мечетью Фатих — ориентиром, который знает весь Стамбул. Заходите на дюрюм и чай.",
      addressLabel: "Адрес",
      address: "Улица Февзи Паша, 22, рядом с мечетью Фатих, Фатих, Стамбул",
      addressTr: "Fevzi Paşa Cd. No: 22, Fatih Camii yakını, 34200 Fatih / İstanbul",
      hoursLabel: "Часы работы",
      daily: "Ежедневно",
      openMap: "Открыть в Google Картах",
      mapCardLabel: "Открыть расположение ресторана у мечети Фатих в Google Картах",
      mapPill: "Мечеть Фатих · открыть карту",
      footerTag: "Сирийский ресторан у мечети Фатих",
      eduBadge: "Учебный проект",
      eduNotice: "Это учебный сайт. Он не принимает оплату, а заказ можно отправить через Telegram. Блюда и цены приведены для примера.",
      footerNote: "Сделано для учебных целей",
      extrasTitle: "Добавить к блюду",
      extrasOptional: "по желанию",
      qtyLabel: "Количество",
      decrease: "Уменьшить количество",
      increase: "Увеличить количество",
      addToCart: "В корзину",
      close: "Закрыть",
      noticeKicker: "TOSKA · учебный проект",
      noticeTitle: "Онлайн-оплата не подключена",
      noticeText: "Оплата картой на сайте не работает: это учебный проект, сайт не принимает деньги. Заказ можно отправить в Telegram, а оплатить — при получении.",
      noticeOk: "Понятно",
      priceRequest: "Цена по запросу",
      addAria: "Добавить в корзину: {name}",
      removeAria: "Убрать позицию: {name}",
      decAria: "Уменьшить количество: {name}",
      incAria: "Увеличить количество: {name}",
      addedToast: "Добавлено в корзину: {name}",
      removedToast: "Позиция удалена из корзины",
      addedLive: "{name} добавлено в корзину. Позиций в корзине: {count}.",
      removedLive: "Позиция удалена. Позиций в корзине: {count}.",
      openStatus: "Сейчас открыто",
      closedStatus: "Сейчас закрыто",
      orderKicker: "TOSKA · оформление заказа",
      orderTitle: "Оформление заказа",
      orderLead: "Заполните данные покупателя — откроется Telegram с готовым текстом заказа.",
      orderItemsTitle: "Ваш заказ",
      orderItemsEmpty: "Корзина пуста — добавьте блюда из меню.",
      orderCartEmpty: "Корзина пуста — добавьте блюда из меню, чтобы оформить заказ.",
      orderNameLabel: "ФИО",
      orderNamePlaceholder: "Иван Иванов",
      orderNameError: "Укажите имя и фамилию.",
      orderMethodLabel: "Способ получения",
      orderPickup: "Самовывоз",
      orderPickupNote: "ул. Февзи Паша, 22",
      orderDelivery: "Доставка",
      orderDeliveryNote: "по адресу покупателя",
      orderAddressLabel: "Адрес доставки",
      orderAddressPlaceholder: "Улица, дом, квартира, район",
      orderAddressError: "Укажите адрес доставки.",
      orderCommentLabel: "Комментарий к заказу",
      orderOptional: "необязательно",
      orderCommentPlaceholder: "Например: без лука, позвонить за 10 минут",
      orderSubmit: "Заказать",
      orderPay: "Оплатить",
      orderTelegramHint: "Откроется Telegram с готовым текстом заказа — его нужно отправить в чат."
    },
    ar: {
      metaTitle: "TOSKA — موقع تعليمي لمطعم سوري قرب جامع الفاتح في إسطنبول",
      metaDesc: "TOSKA — موقع تعليمي من صفحة واحدة لمطعم سوري قرب جامع الفاتح في إسطنبول. قائمة، إضافات وسلة. الموقع لا يبيع شيئًا.",
      skip: "انتقل إلى القائمة",
      brandHome: "توسكا — إلى الرئيسية",
      brandTop: "توسكا — إلى الأعلى",
      mainNav: "التنقل الرئيسي",
      navMenu: "القائمة",
      navContacts: "موقعنا",
      langLabel: "لغة الموقع",
      cart: "السلة",
      yourOrder: "طلبك",
      closeCart: "إغلاق السلة",
      cartEmpty: "سلتك فارغة حاليًا. أضف طبقًا من القائمة، وسيبقى طلبك محفوظًا حتى بعد إعادة تحميل الصفحة.",
      total: "المجموع",
      cartNote: "الدفع الإلكتروني غير مفعّل: هذا مشروع تعليمي.",
      checkout: "إتمام الطلب",
      logoAlt: "شعار TOSKA",
      heroEyebrow: "إسطنبول · حي الفاتح",
      heroTagline: "مطعم سوري قرب جامع الفاتح",
      heroSub: "دوروم سوري، دجاج مقرمش، وبوريك طازج. كل يوم من الساعة 9:00 صباحًا حتى 9:00 مساءً.",
      ctaMenu: "تصفّح القائمة",
      ctaMap: "كيف تصل إلينا؟",
      heroHours: "يوميًا 09:00–21:00",
      heroPlace: "الفاتح، إسطنبول",
      scroll: "إلى القائمة",
      menuEyebrow: "القائمة",
      menuTitle: "اختر ما تشتهيه",
      menuLead: "جميع الأطباق والأسعار في مكان واحد. ويمكنك إضافة صلصة الجبنة أو الصلصة الحارة أو لحم إضافي عند اختيار الطبق.",
      extrasLabel: "إضافات للأطباق",
      catNavLabel: "أقسام القائمة",
      visitEyebrow: "كيف تجدنا",
      visitTitle: "بالقرب من جامع الفاتح",
      visitLead: "مطعمنا السوري يقع بالقرب من جامع الفاتح، المعلم الذي يعرفه كل أهل إسطنبول. تفضّل بتناول دوروم وكوب شاي.",
      addressLabel: "العنوان",
      address: "شارع فوزي باشا، رقم 22، بالقرب من جامع الفاتح، الفاتح، إسطنبول",
      addressTr: "Fevzi Paşa Cd. No: 22, Fatih Camii yakını, 34200 Fatih / İstanbul",
      hoursLabel: "ساعات العمل",
      daily: "يوميًا",
      openMap: "افتح في خرائط Google",
      mapCardLabel: "افتح موقع المطعم قرب جامع الفاتح في خرائط Google",
      mapPill: "جامع الفاتح · افتح الخريطة",
      footerTag: "مطعم سوري قرب جامع الفاتح",
      eduBadge: "مشروع تعليمي",
      eduNotice: "هذا موقع تعليمي. لا يستلم أي مدفوعات، ويمكن إرسال الطلب عبر Telegram. الأطباق والأسعار معروضة على سبيل المثال فقط.",
      footerNote: "صُمّم لأغراض تعليمية",
      extrasTitle: "أضف إلى الطبق",
      extrasOptional: "اختياري",
      qtyLabel: "الكمية",
      decrease: "إنقاص الكمية",
      increase: "زيادة الكمية",
      addToCart: "أضف إلى السلة",
      close: "إغلاق",
      noticeKicker: "TOSKA · مشروع تعليمي",
      noticeTitle: "الدفع الإلكتروني غير مفعّل",
      noticeText: "الدفع بالبطاقة على الموقع غير متاح: هذا مشروع تعليمي، والموقع لا يستلم أموالًا. يمكن إرسال الطلب عبر Telegram والدفع عند الاستلام.",
      noticeOk: "حسنًا، فهمت",
      priceRequest: "السعر عند الطلب",
      addAria: "أضف إلى السلة: {name}",
      removeAria: "إزالة الطبق: {name}",
      decAria: "إنقاص الكمية: {name}",
      incAria: "زيادة الكمية: {name}",
      addedToast: "تمت الإضافة إلى السلة: {name}",
      removedToast: "تمت إزالة الطبق من السلة",
      addedLive: "تمت إضافة {name} إلى السلة. عدد الأطباق في السلة: {count}.",
      removedLive: "تمت إزالة الطبق. عدد الأطباق في السلة: {count}.",
      openStatus: "مفتوح الآن",
      closedStatus: "مغلق الآن",
      orderKicker: "TOSKA · إتمام الطلب",
      orderTitle: "إتمام الطلب",
      orderLead: "املأ بيانات المشتري — سيُفتح Telegram برسالة جاهزة تحتوي على الطلب.",
      orderItemsTitle: "طلبك",
      orderItemsEmpty: "السلة فارغة — أضف أطباقًا من القائمة.",
      orderCartEmpty: "السلة فارغة — أضف أطباقًا من القائمة لإتمام الطلب.",
      orderNameLabel: "الاسم الكامل",
      orderNamePlaceholder: "محمد أحمد",
      orderNameError: "أدخل الاسم والكنية.",
      orderMethodLabel: "طريقة الاستلام",
      orderPickup: "الاستلام من المطعم",
      orderPickupNote: "شارع فوزي باشا، 22",
      orderDelivery: "التوصيل",
      orderDeliveryNote: "إلى عنوان المشتري",
      orderAddressLabel: "عنوان التوصيل",
      orderAddressPlaceholder: "الشارع، رقم المبنى، الشقة، الحي",
      orderAddressError: "أدخل عنوان التوصيل.",
      orderCommentLabel: "تعليق على الطلب",
      orderOptional: "اختياري",
      orderCommentPlaceholder: "مثال: بدون بصل، اتصل قبل 10 دقائق",
      orderSubmit: "اطلب الآن",
      orderPay: "الدفع",
      orderTelegramHint: "سيُفتح Telegram برسالة الطلب الجاهزة — أرسلها في المحادثة."
    },
    he: {
      metaTitle: "TOSKA — מסעדה סורית ליד מסגד אל-פתח באיסטנבול",
      metaDesc: "TOSKA — אתר לימודי בן עמוד אחד של מסעדה סורית ליד מסגד אל-פתח באיסטנבול. תפריט, תוספות וסל. האתר אינו מוכר דבר.",
      skip: "דלג לתפריט",
      brandHome: "TOSKA — לדף הבית",
      brandTop: "TOSKA — למעלה",
      mainNav: "ניווט ראשי",
      navMenu: "תפריט",
      navContacts: "יצירת קשר",
      langLabel: "שפת האתר",
      cart: "סל",
      yourOrder: "ההזמנה שלך",
      closeCart: "סגור את הסל",
      cartEmpty: "הסל ריק כרגע. הוסיפו מנה מהתפריט — וההזמנה תישמר גם אחרי רענון הדף.",
      total: "סה״כ",
      cartNote: "תשלום מקוון אינו מחובר: זהו פרויקט לימודי.",
      checkout: "ביצוע הזמנה",
      logoAlt: "הלוגו של TOSKA",
      heroEyebrow: "איסטנבול · רובע אל-פתח",
      heroTagline: "מסעדה סורית ליד מסגד אל-פתח",
      heroSub: "דורומים סוריים, עוף פריך ובורקס ביתי. כל יום מ-9:00 עד 21:00.",
      ctaMenu: "פתחו את התפריט",
      ctaMap: "איך מגיעים",
      heroHours: "כל יום 09:00–21:00",
      heroPlace: "אל-פתח, איסטנבול",
      scroll: "לתפריט",
      menuEyebrow: "תפריט",
      menuTitle: "בחרו מה שמתחשק",
      menuLead: "כל המנות והמחירים במקום אחד. אפשר להוסיף רוטב גבינה, רוטב חריף או בשר נוסף בעת בחירת המנה.",
      extrasLabel: "תוספות למנות",
      catNavLabel: "קטגוריות התפריט",
      visitEyebrow: "איך מוצאים אותנו",
      visitTitle: "ליד מסגד אל-פתח",
      visitLead: "המסעדה הסורית שלנו נמצאת ליד מסגד אל-פתח — ציון דרך שכל איסטנבול מכירה. בואו לטעום דורום ותה.",
      addressLabel: "כתובת",
      address: "רחוב פבזי פאשה 22, ליד מסגד אל-פתח, אל-פתח, איסטנבול",
      addressTr: "Fevzi Paşa Cd. No: 22, Fatih Camii yakını, 34200 Fatih / İstanbul",
      hoursLabel: "שעות פתיחה",
      daily: "כל יום",
      openMap: "פתחו ב-Google Maps",
      mapCardLabel: "פתחו את מיקום המסעדה ליד מסגד אל-פתח ב-Google Maps",
      mapPill: "מסגד אל-פתח · פתחו את המפה",
      footerTag: "מסעדה סורית ליד מסגד אל-פתח",
      eduBadge: "פרויקט לימודי",
      eduNotice: "זהו אתר לימודי. הוא אינו מקבל תשלומים, ואפשר לשלוח הזמנה דרך Telegram. המנות והמחירים מוצגים רק לשם הדגמה.",
      footerNote: "נבנה למטרות לימוד",
      extrasTitle: "להוסיף למנה",
      extrasOptional: "לפי בחירה",
      qtyLabel: "כמות",
      decrease: "הפחתת הכמות",
      increase: "הגדלת הכמות",
      addToCart: "הוספה לסל",
      close: "סגירה",
      noticeKicker: "TOSKA · פרויקט לימודי",
      noticeTitle: "תשלום מקוון אינו מחובר",
      noticeText: "תשלום בכרטיס באתר אינו פועל: זהו פרויקט לימודי והאתר אינו מקבל כספים. אפשר לשלוח את ההזמנה ב-Telegram ולשלם בעת קבלתה.",
      noticeOk: "הבנתי",
      priceRequest: "מחיר לפי בקשה",
      addAria: "הוספה לסל: {name}",
      removeAria: "הסרת פריט: {name}",
      decAria: "הפחתת הכמות: {name}",
      incAria: "הגדלת הכמות: {name}",
      addedToast: "נוסף לסל: {name}",
      removedToast: "הפריט הוסר מהסל",
      addedLive: "{name} נוסף לסל. פריטים בסל: {count}.",
      removedLive: "הפריט הוסר. פריטים בסל: {count}.",
      openStatus: "פתוח עכשיו",
      closedStatus: "סגור עכשיו",
      orderKicker: "TOSKA · ביצוע הזמנה",
      orderTitle: "ביצוע הזמנה",
      orderLead: "מלאו את פרטי הקונה — ייפתח Telegram עם טקסט ההזמנה המוכן.",
      orderItemsTitle: "ההזמנה שלך",
      orderItemsEmpty: "הסל ריק — הוסיפו מנות מהתפריט.",
      orderCartEmpty: "הסל ריק — הוסיפו מנות מהתפריט כדי לבצע הזמנה.",
      orderNameLabel: "שם מלא",
      orderNamePlaceholder: "ישראל ישראלי",
      orderNameError: "יש למלא שם פרטי ושם משפחה.",
      orderMethodLabel: "אופן קבלת ההזמנה",
      orderPickup: "איסוף עצמי",
      orderPickupNote: "רחוב פבזי פאשה 22",
      orderDelivery: "משלוח",
      orderDeliveryNote: "לכתובת הקונה",
      orderAddressLabel: "כתובת למשלוח",
      orderAddressPlaceholder: "רחוב, מספר בית, דירה, שכונה",
      orderAddressError: "יש למלא כתובת למשלוח.",
      orderCommentLabel: "הערה להזמנה",
      orderOptional: "לא חובה",
      orderCommentPlaceholder: "לדוגמה: בלי בצל, להתקשר 10 דקות לפני",
      orderSubmit: "הזמינו",
      orderPay: "לתשלום",
      orderTelegramHint: "ייפתח Telegram עם נוסח ההזמנה — יש לשלוח אותו בצ׳אט."
    },
    krk: {
      metaTitle: "TOSKA — Фатих мечеть пэлин сирийскэ ресторан, Истанбул",
      metaDesc: "TOSKA — учебнэй сайт: сирийскэ ресторан Фатих мечеть пэлин, Истанбул. Меню, добавки, корзина. Сайт ӈавак продаёт.",
      skip: "Менюг ӈэлвык",
      brandHome: "TOSKA — яраӈыг",
      brandTop: "TOSKA — ӈэгъыӈ",
      mainNav: "Навигация",
      navMenu: "Меню",
      navContacts: "Контакты",
      langLabel: "Сайт йиӈын",
      cart: "Корзина",
      yourOrder: "Твой заказ",
      closeCart: "Корзина закрыть",
      cartEmpty: "Корзина ӈавак пустой. Менюын блюдо добавь — заказ сохранится, страница перезагрузкагын тож.",
      total: "Итого",
      cartNote: "Онлайн-оплата ӈавак подключён: ынан учебнэй проект.",
      checkout: "Заказ оформить",
      logoAlt: "TOSKA логотип",
      heroEyebrow: "Истанбул · Фатих район",
      heroTagline: "Сирийскэ ресторан Фатих мечеть пэлин",
      heroSub: "Сирийскэ дюрюм, хрустящэй курица, домашнэй бёрек. Каждый день 9:00–21:00.",
      ctaMenu: "Менюг ӈэлвык",
      ctaMap: "Как добраться",
      heroHours: "Каждый день 09:00–21:00",
      heroPlace: "Фатих, Истанбул",
      scroll: "Менюг",
      menuEyebrow: "Меню",
      menuTitle: "Выбирай, ӈыто нравится",
      menuLead: "Блюда тэ цены — один место. Сырнэй соус, острэй соус, дополнительнэй мясо — блюдо выборгын добавляй.",
      extrasLabel: "Блюдог добавки",
      catNavLabel: "Меню категории",
      visitEyebrow: "Как найти нас",
      visitTitle: "Фатих мечеть пэлин",
      visitLead: "Наш сирийскэ ресторан — Фатих мечеть пэлин, весь Истанбул знает. Дюрюм тэ чайг заходи.",
      addressLabel: "Адрес",
      address: "Февзи Паша урам, 22, Фатих мечеть пэлин, Фатих, Истанбул",
      addressTr: "Fevzi Paşa Cd. No: 22, Fatih Camii yakını, 34200 Fatih / İstanbul",
      hoursLabel: "Работы часы",
      daily: "Каждый день",
      openMap: "Google Картагын открыть",
      mapCardLabel: "Ресторан место Google Картагын открыть",
      mapPill: "Фатих мечеть · карта открыть",
      footerTag: "Сирийскэ ресторан Фатих мечеть пэлин",
      eduBadge: "Учебнэй проект",
      eduNotice: "Ынан — учебнэй сайт. Оплата ӈавак принимает, заказ Telegramгын отправить можно. Блюда тэ цены — пример.",
      footerNote: "Учебнэй цельгын сделано",
      extrasTitle: "Блюдог добавить",
      extrasOptional: "если хочешь",
      qtyLabel: "Количество",
      decrease: "Количество уменьшить",
      increase: "Количество увеличить",
      addToCart: "Корзинаг",
      close: "Закрыть",
      noticeKicker: "TOSKA · учебнэй проект",
      noticeTitle: "Онлайн-оплата ӈавак подключён",
      noticeText: "Картагын оплата сайтын ӈавак работает: ынан учебнэй проект, сайт деньги ӈавак принимает. Заказ Telegramгын отправить можно, оплата — получениегын.",
      noticeOk: "Понятно",
      priceRequest: "Цена — запросгын",
      addAria: "Корзинаг добавить: {name}",
      removeAria: "Убрать: {name}",
      decAria: "Количество уменьшить: {name}",
      incAria: "Количество увеличить: {name}",
      addedToast: "Корзинаг добавлено: {name}",
      removedToast: "Корзинаын убрано",
      addedLive: "{name} корзинаг добавлено. Корзинагын позиция: {count}.",
      removedLive: "Убрано. Корзинагын позиция: {count}.",
      openStatus: "Сейчас открыто",
      closedStatus: "Сейчас закрыто",
      orderKicker: "TOSKA · заказ оформление",
      orderTitle: "Заказ оформление",
      orderLead: "Покупатель данные заполни — Telegram открывается, заказ текстгын готовый.",
      orderItemsTitle: "Твой заказ",
      orderItemsEmpty: "Корзина пуста — менюын блюдо добавь.",
      orderCartEmpty: "Корзина пуста — заказ оформлениегын менюын блюдо добавь.",
      orderNameLabel: "ФИО",
      orderNamePlaceholder: "Иван Иванов",
      orderNameError: "Имя тэ фамилия укажи.",
      orderMethodLabel: "Получение способ",
      orderPickup: "Самовывоз",
      orderPickupNote: "Февзи Паша урам, 22",
      orderDelivery: "Доставка",
      orderDeliveryNote: "покупатель адресаг",
      orderAddressLabel: "Доставка адрес",
      orderAddressPlaceholder: "Урам, дом, квартира, район",
      orderAddressError: "Доставка адрес укажи.",
      orderCommentLabel: "Заказгын комментарий",
      orderOptional: "обязательнэй ӈавак",
      orderCommentPlaceholder: "Пример: лук ӈавак, 10 минутгын звонок",
      orderSubmit: "Заказать",
      orderPay: "Оплатить",
      orderTelegramHint: "Telegram открывается — заказ текстгын готовый чатгын отправить надо."
    }
  };

  /* ─── Состояние ───────────────────────────────────────────────────────── */

  const state = {
    lang: "ru",
    cart: [],
    activeCat: null
  };

  let dishState = null;
  let categoryObserver = null;
  let toastTimer = null;

  const itemIndex = new Map();
  const categoryIndex = new Map();
  const extrasById = new Map();
  const extraOrder = new Map();

  MENU.extras.forEach((extra, index) => {
    extrasById.set(extra.id, extra);
    extraOrder.set(extra.id, index);
  });

  MENU.categories.forEach((category) => {
    categoryIndex.set(category.id, category);
    category.items.forEach((item) => {
      if (itemIndex.has(item.id)) {
        console.warn("TOSKA: повторяющийся id блюда —", item.id);
      }
      itemIndex.set(item.id, { item, category });
    });
  });

  /* ─── Вспомогательные функции ─────────────────────────────────────────── */

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));

  const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  function esc(value) {
    return String(value).replace(/[&<>"']/g, (char) => ESC_MAP[char]);
  }

  function storageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      /* Приватный режим или запрет хранилища — корзина продолжит работать в памяти. */
    }
  }

  function t(key, vars) {
    const dict = I18N[state.lang] || I18N.ru;
    let text = dict[key] != null ? dict[key] : (I18N.ru[key] != null ? I18N.ru[key] : key);
    if (vars) {
      text = text.replace(/\{(\w+)\}/g, (match, name) => (
        vars[name] != null ? String(vars[name]) : match
      ));
    }
    return text;
  }

  function localize(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[state.lang] || value.ru || value.ar || "";
  }

  function formatPrice(value) {
    const number = Number(value) || 0;
    let formatted;
    try {
      formatted = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 }).format(number);
    } catch (error) {
      formatted = String(number);
    }
    return formatted + "\u00A0" + MENU.currency;
  }

  function hasPrice(item) {
    return typeof item.price === "number" && Number.isFinite(item.price);
  }

  function clampQty(value) {
    const number = parseInt(value, 10);
    if (!Number.isFinite(number)) return 1;
    return Math.min(MAX_QTY, Math.max(1, number));
  }

  /* ─── Корзина: данные и подсчёты ──────────────────────────────────────── */

  function sortExtras(extras) {
    return extras.slice().sort((a, b) => {
      const orderA = extraOrder.has(a) ? extraOrder.get(a) : 999;
      const orderB = extraOrder.has(b) ? extraOrder.get(b) : 999;
      return orderA - orderB;
    });
  }

  function makeKey(id, extras) {
    return id + "|" + sortExtras(extras).join(",");
  }

  function unitPrice(line) {
    const found = itemIndex.get(line.id);
    if (!found) return 0;
    let total = hasPrice(found.item) ? found.item.price : 0;
    line.extras.forEach((extraId) => {
      const extra = extrasById.get(extraId);
      if (extra) total += Number(extra.price) || 0;
    });
    return total;
  }

  function lineTotal(line) {
    return unitPrice(line) * line.qty;
  }

  function cartTotal() {
    return state.cart.reduce((sum, line) => sum + lineTotal(line), 0);
  }

  function cartCount() {
    return state.cart.reduce((sum, line) => sum + line.qty, 0);
  }

  function sanitizeCart(raw) {
    if (!Array.isArray(raw)) return [];
    const merged = new Map();

    raw.forEach((entry) => {
      if (!entry || typeof entry !== "object" || typeof entry.id !== "string") return;
      const found = itemIndex.get(entry.id);
      if (!found || !hasPrice(found.item)) return;

      const allowExtras = found.category.allowExtras !== false;
      let extras = [];
      if (allowExtras && Array.isArray(entry.extras)) {
        extras = sortExtras(Array.from(new Set(
          entry.extras.filter((id) => typeof id === "string" && extrasById.has(id))
        )));
      }

      const qty = clampQty(entry.qty);
      const key = makeKey(entry.id, extras);
      if (merged.has(key)) {
        merged.get(key).qty = Math.min(MAX_QTY, merged.get(key).qty + qty);
      } else {
        merged.set(key, { id: entry.id, extras, qty });
      }
    });

    return Array.from(merged.values());
  }

  function loadCart() {
    const raw = storageGet(STORAGE_KEYS.cart);
    if (!raw) return [];
    try {
      return sanitizeCart(JSON.parse(raw));
    } catch (error) {
      return [];
    }
  }

  function persistCart() {
    storageSet(STORAGE_KEYS.cart, JSON.stringify(state.cart));
  }

  function findLine(key) {
    return state.cart.find((line) => makeKey(line.id, line.extras) === key);
  }

  function addToCart(id, extras, qty) {
    const found = itemIndex.get(id);
    if (!found || !hasPrice(found.item)) return;

    const allowExtras = found.category.allowExtras !== false;
    const cleanExtras = allowExtras
      ? sortExtras(Array.from(new Set((extras || []).filter((extraId) => extrasById.has(extraId)))))
      : [];
    const amount = clampQty(qty);
    const key = makeKey(id, cleanExtras);

    const existing = state.cart.find((line) => makeKey(line.id, line.extras) === key);
    if (existing) {
      existing.qty = Math.min(MAX_QTY, existing.qty + amount);
    } else {
      state.cart.push({ id, extras: cleanExtras, qty: amount });
    }

    persistCart();
    renderCart();

    const name = localize(found.item.name);
    showToast(t("addedToast", { name }));
    announce(t("addedLive", { name, count: cartCount() }));
  }

  function removeLine(key) {
    const index = state.cart.findIndex((line) => makeKey(line.id, line.extras) === key);
    if (index === -1) return;
    state.cart.splice(index, 1);
    persistCart();
    renderCart();
    showToast(t("removedToast"));
    announce(t("removedLive", { count: cartCount() }));
  }

  function changeLineQty(key, delta) {
    const line = findLine(key);
    if (!line) return;
    const next = Math.min(MAX_QTY, Math.max(1, line.qty + delta));
    if (next === line.qty) return;
    line.qty = next;
    persistCart();
    renderCart();

    /* После перерисовки возвращаем фокус на ту же кнопку количества. */
    const attr = delta > 0 ? "cartInc" : "cartDec";
    const dataName = delta > 0 ? "cart-inc" : "cart-dec";
    const buttons = $$("[data-" + dataName + "]");
    const sameButton = buttons.find((button) => button.dataset[attr] === key && !button.disabled);
    if (sameButton) sameButton.focus({ preventScroll: true });
  }

  /* ─── Отрисовка меню ──────────────────────────────────────────────────── */

  function renderExtrasStrip() {
    const container = $("#extras-chips");
    if (!container) return;
    container.innerHTML = MENU.extras.map((extra) => (
      '<span class="extra-chip">' +
        esc(localize(extra.name)) +
        ' <b dir="ltr">+' + esc(formatPrice(extra.price)) + "</b>" +
      "</span>"
    )).join("");
  }

  function dishCard(item, category) {
    const name = localize(item.name);
    const available = hasPrice(item);
    const addLabel = t("addAria", { name });
    const hasImage = typeof item.image === "string" && item.image.trim() !== "";

    const mediaHtml = hasImage
      ? '<div class="dish-media">' +
          '<img class="dish-photo" src="' + esc(item.image) + '" alt="' + esc(name) + '" width="420" height="420" loading="lazy" decoding="async">' +
        "</div>"
      : '<div class="dish-media is-fallback" aria-hidden="true">' +
          '<svg class="icon" focusable="false"><use href="#i-' + esc(category.icon) + '"></use></svg>' +
        "</div>";

    const priceHtml = available
      ? '<span class="dish-price" dir="ltr">' + esc(formatPrice(item.price)) + "</span>"
      : '<span class="dish-price is-request">' + esc(t("priceRequest")) + "</span>";

    const addButton = available
      ? '<div class="dish-foot">' +
          '<button type="button" class="dish-add" data-open-dish="' + esc(item.id) + '" aria-label="' + esc(addLabel) + '" title="' + esc(addLabel) + '"></button>' +
        "</div>"
      : "";

    return (
      '<article class="dish' + (available ? "" : " is-request") + (hasImage ? " has-photo" : " no-photo") + '">' +
        mediaHtml +
        '<div class="dish-main">' +
          '<div class="dish-head">' +
            '<h4 class="dish-name">' + esc(name) + "</h4>" +
            priceHtml +
          "</div>" +
          '<p class="dish-desc">' + esc(localize(item.desc)) + "</p>" +
          addButton +
        "</div>" +
      "</article>"
    );
  }

  function renderMenu() {
    renderExtrasStrip();

    const nav = $("#cat-nav");
    const container = $("#menu-categories");
    if (!nav || !container) return;

    nav.innerHTML = MENU.categories.map((category) => (
      '<a class="cat-chip" href="#cat-' + esc(category.id) + '" data-cat-id="' + esc(category.id) + '">' +
        '<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-' + esc(category.icon) + '"></use></svg>' +
        "<span>" + esc(localize(category.name)) + "</span>" +
      "</a>"
    )).join("");

    container.innerHTML = MENU.categories.map((category) => {
      const cards = category.items.map((item) => dishCard(item, category)).join("");
      return (
        '<section class="menu-category" id="cat-' + esc(category.id) + '" aria-labelledby="cat-title-' + esc(category.id) + '">' +
          '<div class="category-head">' +
            '<span class="category-icon" aria-hidden="true"><svg class="icon" focusable="false"><use href="#i-' + esc(category.icon) + '"></use></svg></span>' +
            '<h3 class="category-title" id="cat-title-' + esc(category.id) + '">' + esc(localize(category.name)) + "</h3>" +
            '<span class="category-line" aria-hidden="true"></span>' +
          "</div>" +
          '<div class="dish-grid">' + cards + "</div>" +
        "</section>"
      );
    }).join("");

    if (state.activeCat) setActiveCategory(state.activeCat);
    setupCategoryObserver();
  }

  function setActiveCategory(categoryId) {
    state.activeCat = categoryId;
    $$(".cat-chip").forEach((chip) => {
      const active = chip.dataset.catId === categoryId;
      chip.classList.toggle("is-active", active);
      if (active) chip.setAttribute("aria-current", "true");
      else chip.removeAttribute("aria-current");
    });
  }

  function setupCategoryObserver() {
    if (categoryObserver) {
      categoryObserver.disconnect();
      categoryObserver = null;
    }
    if (!("IntersectionObserver" in window)) return;

    const sections = $$(".menu-category");
    if (!sections.length) return;

    categoryObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) {
        setActiveCategory(visible[0].target.id.replace(/^cat-/, ""));
      }
    }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });

    sections.forEach((section) => categoryObserver.observe(section));
  }

  /* ─── Отрисовка корзины ───────────────────────────────────────────────── */

  function renderCart() {
    const cartEl = $("#cart");
    const badge = $("#cart-count");
    const linesEl = $("#cart-lines");
    const emptyEl = $("#cart-empty");
    const totalEl = $("#cart-total");
    const checkoutBtn = $("#cart-checkout");
    if (!cartEl || !badge || !linesEl || !emptyEl || !totalEl || !checkoutBtn) return;

    const count = cartCount();
    badge.textContent = count > 99 ? "99+" : String(count);
    cartEl.classList.toggle("is-empty", count === 0);

    if (!state.cart.length) {
      linesEl.innerHTML = "";
      emptyEl.hidden = false;
      linesEl.hidden = true;
    } else {
      emptyEl.hidden = true;
      linesEl.hidden = false;
      linesEl.innerHTML = state.cart.map((line) => {
        const found = itemIndex.get(line.id);
        if (!found) return "";

        const key = makeKey(line.id, line.extras);
        const name = localize(found.item.name);
        const extraNames = line.extras
          .map((extraId) => extrasById.get(extraId))
          .filter(Boolean)
          .map((extra) => localize(extra.name));

        const extrasHtml = extraNames.length
          ? '<p class="cart-line-extras">+ ' + esc(extraNames.join(", ")) + "</p>"
          : "";

        const removeLabel = t("removeAria", { name });
        const plusDisabled = line.qty >= MAX_QTY ? " disabled" : "";
        const minusDisabled = line.qty <= 1 ? " disabled" : "";

        return (
          '<div class="cart-line" data-key="' + esc(key) + '">' +
            '<div class="cart-line-info">' +
              '<p class="cart-line-name">' + esc(name) + "</p>" +
              extrasHtml +
            "</div>" +
            '<button type="button" class="cart-remove" data-remove-line="' + esc(key) + '" aria-label="' + esc(removeLabel) + '" title="' + esc(removeLabel) + '">' +
              '<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-trash"></use></svg>' +
            "</button>" +
            '<div class="cart-line-foot">' +
              '<div class="stepper stepper-sm">' +
                '<button type="button" data-cart-dec="' + esc(key) + '" aria-label="' + esc(t("decAria", { name })) + '"' + minusDisabled + ">−</button>" +
                "<span>" + line.qty + "</span>" +
                '<button type="button" data-cart-inc="' + esc(key) + '" aria-label="' + esc(t("incAria", { name })) + '"' + plusDisabled + ">+</button>" +
              "</div>" +
              '<span class="cart-line-price" dir="ltr">' + esc(formatPrice(lineTotal(line))) + "</span>" +
            "</div>" +
          "</div>"
        );
      }).join("");
    }

    totalEl.textContent = formatPrice(cartTotal());
    checkoutBtn.disabled = count === 0;
  }

  function openCart(open) {
    const cartEl = $("#cart");
    const toggle = $("#cart-toggle");
    if (!cartEl || !toggle) return;
    cartEl.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("cart-open", open);
  }

  /* ─── Окно выбора добавок ─────────────────────────────────────────────── */

  function dishUnitPrice() {
    if (!dishState) return 0;
    const found = itemIndex.get(dishState.itemId);
    if (!found) return 0;
    let total = hasPrice(found.item) ? found.item.price : 0;
    dishState.selected.forEach((extraId) => {
      const extra = extrasById.get(extraId);
      if (extra) total += Number(extra.price) || 0;
    });
    return total;
  }

  function dishDialogTotal() {
    return dishState ? dishUnitPrice() * dishState.qty : 0;
  }

  function updateDishQtyUI() {
    if (!dishState) return;
    const qtyEl = $("#dish-qty");
    const totalEl = $("#dish-total");
    const minusBtn = $('[data-dish-qty="-1"]');
    const plusBtn = $('[data-dish-qty="1"]');

    if (qtyEl) qtyEl.textContent = String(dishState.qty);
    if (totalEl) totalEl.textContent = formatPrice(dishDialogTotal());
    if (minusBtn) minusBtn.disabled = dishState.qty <= 1;
    if (plusBtn) plusBtn.disabled = dishState.qty >= MAX_QTY;
  }

  function renderDishDialog() {
    if (!dishState) return;
    const found = itemIndex.get(dishState.itemId);
    if (!found) return;

    const { item, category } = found;
    const categoryEl = $("#dish-category");
    const titleEl = $("#dish-dialog-title");
    const descEl = $("#dish-desc");
    const extrasBlock = $("#dish-extras-block");
    const extrasEl = $("#dish-extras");
    const addLabel = $("#dish-add-btn span");

    if (categoryEl) categoryEl.textContent = localize(category.name);
    if (titleEl) titleEl.textContent = localize(item.name);
    if (descEl) descEl.textContent = localize(item.desc);
    if (addLabel) addLabel.textContent = t("addToCart");

    const allowExtras = category.allowExtras !== false && MENU.extras.length > 0;
    if (extrasBlock) extrasBlock.hidden = !allowExtras;

    if (extrasEl) {
      if (!allowExtras) {
        extrasEl.innerHTML = "";
      } else {
        extrasEl.innerHTML = MENU.extras.map((extra) => {
          const checked = dishState.selected.has(extra.id);
          return (
            '<label class="extra-option' + (checked ? " is-checked" : "") + '">' +
              '<input type="checkbox" value="' + esc(extra.id) + '"' + (checked ? " checked" : "") + ">" +
              '<span class="extra-check" aria-hidden="true"></span>' +
              '<span class="extra-name">' + esc(localize(extra.name)) + "</span>" +
              '<span class="extra-price" dir="ltr">+' + esc(formatPrice(extra.price)) + "</span>" +
            "</label>"
          );
        }).join("");
      }
    }

    updateDishQtyUI();
  }

  function openDishDialog(itemId) {
    const found = itemIndex.get(itemId);
    if (!found || !hasPrice(found.item)) return;

    dishState = { itemId, qty: 1, selected: new Set() };
    renderDishDialog();

    const dialog = $("#dish-dialog");
    if (dialog) openDialog(dialog);
  }

  function changeDishQty(delta) {
    if (!dishState) return;
    const next = Math.min(MAX_QTY, Math.max(1, dishState.qty + delta));
    if (next === dishState.qty) return;
    dishState.qty = next;
    updateDishQtyUI();
  }

  function confirmDishAdd() {
    if (!dishState) return;
    const extras = MENU.extras
      .map((extra) => extra.id)
      .filter((extraId) => dishState.selected.has(extraId));
    const id = dishState.itemId;
    const qty = dishState.qty;

    dishState = null;
    const dialog = $("#dish-dialog");
    if (dialog) closeDialog(dialog);
    addToCart(id, extras, qty);
  }

  /* ─── Диалоги и уведомления ───────────────────────────────────────────── */

  function syncModalClass() {
    const hasOpenDialog = Boolean(document.querySelector("dialog.modal[open]"));
    document.body.classList.toggle("modal-open", hasOpenDialog);
  }

  function focusDialogCard(dialog) {
    const card = dialog.querySelector(".dialog-card");
    if (!card) return;
    if (!card.hasAttribute("tabindex")) card.setAttribute("tabindex", "-1");
    card.focus({ preventScroll: true });
  }

  function openDialog(dialog) {
    if (!dialog || dialog.open) return;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    syncModalClass();
    focusDialogCard(dialog);
  }

  function closeDialog(dialog) {
    if (!dialog) return;
    if (dialog.open && typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
    if (dialog.id === "dish-dialog") dishState = null;
    syncModalClass();
  }

  function openNotice() {
    const dialog = $("#notice-dialog");
    if (dialog) openDialog(dialog);
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  function announce(message) {
    const live = $("#cart-live");
    if (!live) return;
    live.textContent = "";
    window.setTimeout(() => {
      live.textContent = message;
    }, 40);
  }

  /* ─── Часы работы по Стамбулу ─────────────────────────────────────────── */

  function istanbulMinutes() {
    try {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Istanbul",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
      }).formatToParts(new Date());
      let hours = 0;
      let minutes = 0;
      parts.forEach((part) => {
        if (part.type === "hour") hours = Number(part.value) % 24;
        if (part.type === "minute") minutes = Number(part.value);
      });
      return hours * 60 + minutes;
    } catch (error) {
      const now = new Date();
      return now.getHours() * 60 + now.getMinutes();
    }
  }

  function updateOpenStatus() {
    const status = $("#open-status");
    const text = $("#open-status-text");
    if (!status || !text) return;
    const now = istanbulMinutes();
    const open = now >= OPEN_MINUTES && now < CLOSE_MINUTES;
    status.classList.toggle("is-open", open);
    status.classList.toggle("is-closed", !open);
    text.textContent = t(open ? "openStatus" : "closedStatus");
  }

  /* ─── Оформление заказа и отправка в Telegram ─────────────────────────── */

  const ORDER_TEXT = {
    heading: "Заказ с сайта TOSKA",
    extras: "Добавки",
    total: "Итого",
    name: "Имя",
    method: "Способ получения",
    pickup: "Самовывоз",
    delivery: "Доставка",
    pickupAddress: "Адрес самовывоза",
    deliveryAddress: "Адрес доставки",
    comment: "Комментарий",
    pickupAddressValue: "ул. Февзи Паша, 22, рядом с мечетью Фатих, Фатих, Стамбул"
  };

  function orderDialogEl() {
    return $("#order-dialog");
  }

  function orderTextPrice(value) {
    return formatPrice(value).replace(/\u00A0/g, " ");
  }

  function orderMethod() {
    const form = $("#order-form");
    const checked = form ? $('input[name="method"]:checked', form) : null;
    return checked && checked.value === "delivery" ? "delivery" : "pickup";
  }

  function renderOrderSummary() {
    const list = $("#order-lines");
    const totalEl = $("#order-total");
    if (!list || !totalEl) return;

    if (!state.cart.length) {
      list.innerHTML = '<li class="order-line is-empty">' + esc(t("orderItemsEmpty")) + "</li>";
      totalEl.textContent = formatPrice(0);
      return;
    }

    list.innerHTML = state.cart.map((line) => {
      const found = itemIndex.get(line.id);
      if (!found) return "";
      const extras = line.extras
        .map((extraId) => extrasById.get(extraId))
        .filter(Boolean)
        .map((extra) => localize(extra.name));
      const extrasHtml = extras.length
        ? '<p class="order-line-extras">+ ' + esc(extras.join(", ")) + "</p>"
        : "";
      return (
        '<li class="order-line">' +
          '<div class="order-line-main">' +
            '<span class="order-line-name">' + esc(localize(found.item.name)) + "</span>" +
            '<span class="order-line-qty" dir="ltr">× ' + line.qty + "</span>" +
          "</div>" +
          '<span class="order-line-price" dir="ltr">' + esc(formatPrice(lineTotal(line))) + "</span>" +
          extrasHtml +
        "</li>"
      );
    }).join("");
    totalEl.textContent = formatPrice(cartTotal());
  }

  function clearOrderError(field) {
    const input = $("#order-" + field);
    const error = $("#order-" + field + "-error");
    if (input) {
      input.removeAttribute("aria-invalid");
      input.classList.remove("is-invalid");
    }
    if (error) {
      error.textContent = "";
      error.hidden = true;
    }
  }

  function setOrderError(field, key) {
    const input = $("#order-" + field);
    const error = $("#order-" + field + "-error");
    if (input) {
      input.setAttribute("aria-invalid", "true");
      input.classList.add("is-invalid");
    }
    if (error) {
      error.textContent = t(key);
      error.hidden = false;
    }
  }

  function clearOrderAlert() {
    const alertEl = $("#order-alert");
    if (alertEl) {
      alertEl.textContent = "";
      alertEl.hidden = true;
    }
  }

  function setOrderAlert(key) {
    const alertEl = $("#order-alert");
    if (!alertEl) return;
    alertEl.textContent = t(key);
    alertEl.hidden = false;
  }

  function clearOrderErrors() {
    clearOrderError("name");
    clearOrderError("address");
    clearOrderAlert();
  }

  function updateOrderMethodUI() {
    const form = $("#order-form");
    if (!form) return;
    const method = orderMethod();
    const addressField = $("#order-address-field");
    const addressInput = $("#order-address");

    $$(".order-method", form).forEach((option) => {
      const input = $("input", option);
      option.classList.toggle("is-checked", Boolean(input && input.checked));
    });

    if (addressField) addressField.hidden = method !== "delivery";
    if (addressInput) addressInput.setAttribute("aria-required", method === "delivery" ? "true" : "false");
    if (method !== "delivery") clearOrderError("address");
  }

  function renderOrderDialog() {
    renderOrderSummary();
    updateOrderMethodUI();
    const summary = $("#order-lines");
    if (summary) summary.scrollTop = 0;
  }

  function openOrderDialog() {
    const dialog = orderDialogEl();
    if (!dialog || !state.cart.length) return;
    openCart(false);
    clearOrderErrors();
    renderOrderDialog();
    openDialog(dialog);
  }

  function buildOrderText(data) {
    const rows = [];
    rows.push(ORDER_TEXT.heading);
    rows.push("");

    state.cart.forEach((line, index) => {
      const found = itemIndex.get(line.id);
      if (!found) return;
      const name = (found.item.name && found.item.name.ru) || "";
      const qtyPart = line.qty > 1 ? " × " + line.qty : "";
      rows.push((index + 1) + ". " + name + qtyPart + " — " + orderTextPrice(lineTotal(line)));

      const extras = line.extras
        .map((extraId) => extrasById.get(extraId))
        .filter(Boolean);
      if (extras.length) {
        rows.push("   " + ORDER_TEXT.extras + ": " + extras.map((extra) => {
          const extraName = (extra.name && extra.name.ru) || "";
          return extraName + " (+" + orderTextPrice(extra.price) + ")";
        }).join(", "));
      }
    });

    rows.push("");
    rows.push(ORDER_TEXT.total + ": " + orderTextPrice(cartTotal()));
    rows.push(ORDER_TEXT.name + ": " + data.name);
    rows.push(ORDER_TEXT.method + ": " + (data.method === "delivery" ? ORDER_TEXT.delivery : ORDER_TEXT.pickup));
    if (data.method === "delivery") {
      rows.push(ORDER_TEXT.deliveryAddress + ": " + data.address);
    } else {
      rows.push(ORDER_TEXT.pickupAddress + ": " + ORDER_TEXT.pickupAddressValue);
    }
    if (data.comment) rows.push(ORDER_TEXT.comment + ": " + data.comment);

    return rows.join("\n");
  }

  function buildTelegramUrl(text) {
    return "https://t.me/" + TELEGRAM_USERNAME + "?text=" + encodeURIComponent(text);
  }

  function submitOrder(event) {
    if (event) event.preventDefault();
    const form = $("#order-form");
    if (!form) return;

    if (!state.cart.length) {
      renderOrderSummary();
      setOrderAlert("orderCartEmpty");
      return;
    }
    clearOrderAlert();

    const nameInput = $("#order-name");
    const addressInput = $("#order-address");
    const commentInput = $("#order-comment");
    const method = orderMethod();

    const name = (nameInput && nameInput.value || "").trim();
    const address = (addressInput && addressInput.value || "").trim();
    const comment = (commentInput && commentInput.value || "").trim();

    let firstInvalid = null;
    if (!name) {
      setOrderError("name", "orderNameError");
      firstInvalid = firstInvalid || nameInput;
    } else {
      clearOrderError("name");
    }

    if (method === "delivery" && !address) {
      setOrderError("address", "orderAddressError");
      firstInvalid = firstInvalid || addressInput;
    } else {
      clearOrderError("address");
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const text = buildOrderText({ name, address, method, comment });
    const url = buildTelegramUrl(text);
    const win = window.open(url, "_blank");
    if (win) {
      try { win.opener = null; } catch (error) { /* ignore */ }
    } else {
      window.location.href = url;
    }
  }

  /* ─── Язык ────────────────────────────────────────────────────────────── */

  function applyLanguage(lang, options) {
    const settings = options || {};
    const nextLang = LANGS.includes(lang) ? lang : "ru";
    state.lang = nextLang;

    const dict = I18N[nextLang];
    document.documentElement.lang = nextLang;
    document.documentElement.dir = (nextLang === "ar" || nextLang === "he") ? "rtl" : "ltr";

    $$("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (dict[key] != null) element.textContent = dict[key];
    });

    $$("[data-i18n-aria-label]").forEach((element) => {
      const key = element.dataset.i18nAriaLabel;
      if (dict[key] != null) element.setAttribute("aria-label", dict[key]);
    });

    $$("[data-i18n-alt]").forEach((element) => {
      const key = element.dataset.i18nAlt;
      if (dict[key] != null) element.setAttribute("alt", dict[key]);
    });

    $$("[data-i18n-placeholder]").forEach((element) => {
      const key = element.dataset.i18nPlaceholder;
      if (dict[key] != null) element.setAttribute("placeholder", dict[key]);
    });

    document.title = dict.metaTitle;
    const meta = $('meta[name="description"]');
    if (meta) meta.setAttribute("content", dict.metaDesc);

    $$(".lang-btn").forEach((button) => {
      const active = button.dataset.lang === nextLang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    renderMenu();
    renderCart();
    updateOpenStatus();
    if (dishState) renderDishDialog();
    const orderDialogOpen = orderDialogEl();
    if (orderDialogOpen && orderDialogOpen.open) {
      clearOrderErrors();
      renderOrderDialog();
    }

    if (settings.persist !== false) {
      storageSet(STORAGE_KEYS.lang, nextLang);
    }
  }

  function loadLanguage() {
    const saved = storageGet(STORAGE_KEYS.lang);
    return LANGS.includes(saved) ? saved : "ru";
  }

  /* ─── События ─────────────────────────────────────────────────────────── */

  function bindEvents() {
    document.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const langBtn = target.closest(".lang-btn");
      if (langBtn) {
        if (langBtn.dataset.lang !== state.lang) {
          applyLanguage(langBtn.dataset.lang);
        }
        return;
      }

      const addBtn = target.closest("[data-open-dish]");
      if (addBtn) {
        openDishDialog(addBtn.dataset.openDish);
        return;
      }

      const toggle = target.closest("#cart-toggle");
      if (toggle) {
        const cartEl = $("#cart");
        openCart(!(cartEl && cartEl.classList.contains("is-open")));
        return;
      }

      const cartClose = target.closest("[data-cart-close]");
      if (cartClose) {
        openCart(false);
        const toggleBtn = $("#cart-toggle");
        if (toggleBtn) toggleBtn.focus({ preventScroll: true });
        return;
      }

      const removeBtn = target.closest("[data-remove-line]");
      if (removeBtn) {
        removeLine(removeBtn.dataset.removeLine);
        return;
      }

      const decBtn = target.closest("[data-cart-dec]");
      if (decBtn) {
        changeLineQty(decBtn.dataset.cartDec, -1);
        return;
      }

      const incBtn = target.closest("[data-cart-inc]");
      if (incBtn) {
        changeLineQty(incBtn.dataset.cartInc, 1);
        return;
      }

      const dishQtyBtn = target.closest("[data-dish-qty]");
      if (dishQtyBtn) {
        changeDishQty(parseInt(dishQtyBtn.dataset.dishQty, 10) || 0);
        return;
      }

      if (target.closest("#dish-add-btn")) {
        confirmDishAdd();
        return;
      }

      const closeBtn = target.closest("[data-close-dialog]");
      if (closeBtn) {
        const dialog = closeBtn.closest("dialog");
        if (dialog) closeDialog(dialog);
        return;
      }

      const checkoutBtn = target.closest("#cart-checkout");
      if (checkoutBtn) {
        if (checkoutBtn.disabled || !state.cart.length) return;
        openOrderDialog();
        return;
      }

      const payBtn = target.closest("#order-pay");
      if (payBtn) {
        openNotice();
        return;
      }

      const chip = target.closest(".cat-chip");
      if (chip) {
        setActiveCategory(chip.dataset.catId);
        return;
      }

      const cartEl = $("#cart");
      if (cartEl && cartEl.classList.contains("is-open") && !target.closest("#cart")) {
        openCart(false);
      }
    });

    document.addEventListener("change", (event) => {
      const input = event.target;
      if (!(input instanceof HTMLInputElement)) return;

      if (input.type === "radio" && input.name === "method" && input.closest("#order-form")) {
        updateOrderMethodUI();
        return;
      }

      if (input.type !== "checkbox" || !input.closest("#dish-extras") || !dishState) return;

      const extraId = input.value;
      if (input.checked) dishState.selected.add(extraId);
      else dishState.selected.delete(extraId);

      const option = input.closest(".extra-option");
      if (option) option.classList.toggle("is-checked", input.checked);

      const totalEl = $("#dish-total");
      if (totalEl) totalEl.textContent = formatPrice(dishDialogTotal());
    });

    document.addEventListener("input", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement) || !target.closest("#order-form")) return;
      if (target.id === "order-name") clearOrderError("name");
      else if (target.id === "order-address") clearOrderError("address");
    });

    const orderForm = $("#order-form");
    if (orderForm) orderForm.addEventListener("submit", submitOrder);

    document.addEventListener("focusin", (event) => {
      const cartEl = $("#cart");
      const target = event.target;
      if (!cartEl || !(target instanceof Node)) return;
      if (cartEl.classList.contains("is-open") && !cartEl.contains(target)) {
        openCart(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      const cartEl = $("#cart");
      if (cartEl && cartEl.classList.contains("is-open") && !document.querySelector("dialog.modal[open]")) {
        openCart(false);
        const toggle = $("#cart-toggle");
        if (toggle) toggle.focus({ preventScroll: true });
      }
    });

    $$("dialog.modal").forEach((dialog) => {
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) closeDialog(dialog);
      });
      dialog.addEventListener("close", () => {
        if (dialog.id === "dish-dialog") dishState = null;
        if (dialog.id === "order-dialog" && !document.querySelector("dialog.modal[open]")) {
          const toggleBtn = $("#cart-toggle");
          if (toggleBtn) toggleBtn.focus({ preventScroll: true });
        }
        syncModalClass();
      });
    });

    const mobileQuery = window.matchMedia("(max-width: 720px)");
    const onViewportChange = (event) => {
      if (!event.matches) openCart(false);
    };
    if (typeof mobileQuery.addEventListener === "function") {
      mobileQuery.addEventListener("change", onViewportChange);
    } else if (typeof mobileQuery.addListener === "function") {
      mobileQuery.addListener(onViewportChange);
    }

    window.setInterval(updateOpenStatus, 60000);
  }

  function init() {
    state.lang = loadLanguage();
    state.cart = loadCart();
    bindEvents();
    applyLanguage(state.lang, { persist: false });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
