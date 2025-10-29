// Translation data
const translations = {
    uz: {
        restaurant_name: "Khiva Saroy",
        nav_home: "Bosh Sahifa",
        nav_about: "Biz Haqimizda",
        nav_menu: "Menyu",
        nav_gallery: "Galereya",
        nav_events: "Tadbirlar",
        nav_contact: "Aloqa",
        nav_reservation: "Stol Band Qilish",
        hero_title: "Khiva Saroy Restorani",
        hero_subtitle: "O'zbekistonning an'anaviy taomlarini hasrat bilan tayyorlaymiz. Sizni bizning restoranimizda kutamiz!",
        hero_menu: "Menyuni Ko'rish",
        hero_reservation: "Stol Band Qilish",
        about_title: "Bizning Hikoyamiz",
        about_subtitle: "1995 yildan beri an'ana va lazzat",
        about_welcome: "Khiva Saroyga Xush Kelibsiz",
        about_desc1: "1995 yilda tashkil etilgan Khiva Saroy O'zbekistonning an'anaviy taomlarini sizning stolingizga olib keladi. Bizning retseptlarimiz avlodlardan avlodga o'tib, Buyuk Ipak Yo'lining boy oshpazlik merosini saqlab qolgan.",
        about_desc2: "Har bir taom an'ana, madaniyat va O'zbekiston tanish bo'lgan iliq mehmondo'stlik haqida hikoya qiladi. Bizning oshpazlarimiz esda qolarli ovqatlanish tajribasini yaratish uchun faqat eng yaxshi ingredientlardan foydalanadilar.",
        about_feature1: "An'anaviy Retseptlar",
        about_feature2: "Yangi Ingredientlar",
        about_feature3: "Mukofot Sohibi",
        offers_title: "Maxsus Takliflar",
        offers_subtitle: "Eksklyuziv shartnomalar va aksiyalardan foydalaning",
        offer1_title: "Hafta Ichi Tushlik Taklifi",
        offer1_desc: "Dushanbadan jumagacha soat 11:00 dan 15:00 gacha barcha tushlik menyusi buyurtmalarida 20% chegirma",
        offer2_title: "Chorshanba Kuni Vino Kechasi",
        offer2_desc: "Har chorshanba kuni har qanday asosiy taom bilan tanlangan vinolar 50% chegirma",
        offer3_title: "Tug'ilgan Kun Bayrami",
        offer3_desc: "4 kishidan ortiq bo'lgan tug'ilgan kun mehmonlari uchun bepul desert",
        offer_book: "Band Qilish",
        menu_title: "Bizning Menyu",
        menu_subtitle: "O'zbekistonning an'anaviy lazzatlarini kashf eting",
        menu_all: "Hammasi",
        menu_appetizers: "Istavollar",
        menu_main: "Asosiy Taomlar",
        menu_desserts: "Desertlar",
        menu_drinks: "Ichimliklar",
        gallery_title: "Bizning Galereya",
        gallery_subtitle: "Restoran, taomlar va tadbirlarimiz haqida vizual sayohat",
        gallery_all: "Hammasi",
        gallery_food: "Taomlar",
        gallery_interior: "Interyer",
        gallery_events: "Tadbirlar",
        gallery_item1_title: "An'anaviy Osh",
        gallery_item1_desc: "Qo'y go'shti, guruch, sabzi va ziravorlardan tayyorlangan maxsus taom",
        gallery_item2_title: "Asosiy Zal",
        gallery_item2_desc: "Xiva me'moriy uslubida bezatilgan zamonaviy interyer",
        gallery_item3_title: "Somsa",
        gallery_item3_desc: "Go'sht va piyoz bilan to'ldirilgan an'anaviy pishiriq",
        gallery_item4_title: "An'anaviy Musiqa Kechasi",
        gallery_item4_desc: "Har juma kuni o'zbek xalq musiqasi kontsertlari",
        chef_title: "Bosh Oshpazimiz Bilan Tanishing",
        chef_desc1: "Bosh oshpaz Alimardon an'anaviy o'zbek oshxonasida 20 yildan ortiq tajribaga ega. Toshkentda oshpazlik san'ati bo'yicha tahsil olgan, u har bir taomga an'anaviy lazzatlar va texnikalarni olib keladi.",
        chef_desc2: "Uning O'zbekistonning boy oshpazlik merosini saqlab qolishga bo'lgan ishtiyoqi oshxonamizdan chiqadigan har bir taomda namoyon bo'ladi. Mukammal oshdan tortib nozik somsalargacha, har bir retsept avlodlardan avlodga o'tgan.",
        chef_quote: "\"Ovqat nafaqat ozuqa, balki bizning madaniyatimiz va an'analarimiz haqidagi hikoyadir.\"",
        events_title: "Kelgusi Tadbirlar",
        events_subtitle: "Maxsus ovqatlanish tajribalari uchun bizga qo'shiling",
        event1_date: "Har Juma",
        event1_title: "An'anaviy Musiqa Kechasi",
        event1_desc: "Ovqatlanish paytida o'zbek xalq musiqasining jonli ijrolaridan bahramand bo'ling. Dutor va doira kabi an'anaviy asboblar bilan.",
        event2_date: "15 Oktyabr",
        event2_title: "Osh Festivali",
        event2_desc: "O'zbekistonning milliy taomini 5 xil mintaqaviy osh navlari bilan maxsus menyu bilan nishonlang.",
        event3_date: "5 Noyabr",
        event3_title: "Vino Juftlash Kechasi",
        event3_desc: "Markaziy Osiyo va undan tashqaridagi mukammal juftlashtirilgan vinolar bilan tayyorlangan 5 kursli menyu.",
        event_book: "Stol Band Qilish",
        testimonials_title: "Mehmonlarimiz Nima Deydilar",
        testimonial1_text: "\"Khiva Saroydagi ovqat meni Toshkentdagi buvimning oshxonasiga qaytardi. Lazzatlar an'anaviy va atmosfera iliq va taklifnoma.\"",
        testimonial1_author: "- Aziza R.",
        testimonial2_text: "\"Biz bu erda yilligimizni nishonladik va xodimlar buni maxsus qilish uchun kundalik vazifalaridan tashqariga chiqishdi. Osh O'zbekistondan tashqarida yegan eng yaxshi osh edi!\"",
        testimonial2_author: "- Mark T.",
        testimonial3_text: "\"Shashlik mukammal grilda pishirilgan va somsa bolalik xotiralarini qaytardi. Oila bilan yana kelishimni kutolmayman!\"",
        testimonial3_author: "- Nodira S.",
        contact_title: "Biz Bilan Bog'laning",
        contact_subtitle: "Sizdan xabar olishni istardik",
        contact_getintouch: "Bog'lanish",
        contact_address: "Manzil",
        contact_address_value: "123 Markaziy Ko'cha, Toshkent, O'zbekiston",
        contact_phone: "Telefon",
        contact_phone_value: "+998 71 123 4567",
        contact_email: "Email",
        contact_email_value: "info@khivasaroy.com",
        contact_hours: "Ish Vaqtlari",
        contact_hours_value: "Dushanba - Yakshanba: 11:00 - 23:00",
        contact_sendmessage: "Bizga Xabar Yuboring",
        contact_name_placeholder: "Ismingiz",
        contact_email_placeholder: "Emailingiz",
        contact_subject_placeholder: "Mavzu",
        contact_message_placeholder: "Xabaringiz",
        contact_send: "Xabar Yuborish",
        footer_restaurant: "Khiva Saroy",
        footer_desc: "Shaharning markazida O'zbekistonning an'anaviy ta'mini his eting. An'anaviy retseptlar, iliq mehmondo'stlik va unutilmas ovqatlanish tajribasi.",
        footer_quicklinks: "Tez Havolalar",
        footer_contact: "Aloqa Ma'lumotlari",
        footer_address: "123 Markaziy Ko'cha, Toshkent",
        footer_phone: "+998 71 123 4567",
        footer_email: "info@khivasaroy.com",
        footer_hours: "Ish Vaqtlari",
        footer_hours1: "Dushanba - Payshanba: 11:00 - 22:00",
        footer_hours2: "Juma - Shanba: 11:00 - 23:00",
        footer_hours3: "Yakshanba: 12:00 - 21:00",
        footer_copyright: "© 2023 Khiva Saroy Restorani. Barcha huquqlar himoyalangan.",
        modal_title: "Stol Band Qilish",
        modal_name: "To'liq Ism",
        modal_email: "Email",
        modal_phone: "Telefon Raqami",
        modal_date: "Sana",
        modal_time: "Vaqt",
        modal_time_select: "Vaqtni Tanlang",
        modal_guests: "Mehmonlar Soni",
        modal_guests_select: "Mehmonlarni Tanlang",
        modal_guest1: "1 Kishi",
        modal_guest2: "2 Kishi",
        modal_guest3: "3 Kishi",
        modal_guest4: "4 Kishi",
        modal_guest5: "5 Kishi",
        modal_guest6: "6 Kishi",
        modal_guest7: "7 Kishi",
        modal_guest8: "8 Kishi",
        modal_guest9: "9+ Kishi",
        modal_requests: "Maxsus So'rovlar",
        modal_book: "Band Qilish",
        modal_success: "Sizning band qilishingiz muvaffaqiyatli yuborildi! Tasdiqlash uchun siz bilan tez orada bog'lanamiz."
    },
    en: {
        restaurant_name: "Khiva Saroy",
        nav_home: "Home",
        nav_about: "About",
        nav_menu: "Menu",
        nav_gallery: "Gallery",
        nav_events: "Events",
        nav_contact: "Contact",
        nav_reservation: "Make Reservation",
        hero_title: "Khiva Saroy Restaurant",
        hero_subtitle: "We prepare traditional Uzbek dishes with passion. We welcome you to our restaurant!",
        hero_menu: "View Menu",
        hero_reservation: "Book a Table",
        about_title: "Our Story",
        about_subtitle: "Tradition and taste since 1995",
        about_welcome: "Welcome to Khiva Saroy",
        about_desc1: "Founded in 1995, Khiva Saroy brings the authentic flavors of Uzbekistan to your table. Our recipes have been passed down through generations, preserving the rich culinary heritage of the Silk Road.",
        about_desc2: "Every dish tells a story of tradition, culture, and the warm hospitality that Uzbekistan is known for. Our chefs use only the finest ingredients to create memorable dining experiences.",
        about_feature1: "Authentic Recipes",
        about_feature2: "Fresh Ingredients",
        about_feature3: "Award Winning",
        offers_title: "Special Offers",
        offers_subtitle: "Take advantage of our exclusive deals and promotions",
        offer1_title: "Weekday Lunch Special",
        offer1_desc: "Enjoy 20% off all lunch menu items Monday through Friday from 11am-3pm",
        offer2_title: "Wine & Dine Wednesday",
        offer2_desc: "50% off selected bottles of wine with any main course every Wednesday",
        offer3_title: "Birthday Celebration",
        offer3_desc: "Complimentary dessert for birthday guests with a party of 4 or more",
        offer_book: "Book Now",
        menu_title: "Our Menu",
        menu_subtitle: "Discover the authentic flavors of Uzbekistan",
        menu_all: "All",
        menu_appetizers: "Appetizers",
        menu_main: "Main Courses",
        menu_desserts: "Desserts",
        menu_drinks: "Drinks",
        gallery_title: "Our Gallery",
        gallery_subtitle: "Take a visual journey through our restaurant, dishes and events",
        gallery_all: "All",
        gallery_food: "Food",
        gallery_interior: "Interior",
        gallery_events: "Events",
        gallery_item1_title: "Traditional Plov",
        gallery_item1_desc: "Special dish made with lamb, rice, carrots and spices",
        gallery_item2_title: "Main Hall",
        gallery_item2_desc: "Modern interior decorated in Khiva architectural style",
        gallery_item3_title: "Samsa",
        gallery_item3_desc: "Traditional pastry filled with meat and onions",
        gallery_item4_title: "Traditional Music Night",
        gallery_item4_desc: "Uzbek folk music concerts every Friday",
        chef_title: "Meet Our Master Chef",
        chef_desc1: "Chef Alimardon has over 20 years of experience in traditional Uzbek cuisine. Trained in the culinary arts in Tashkent, he brings authentic flavors and techniques to every dish.",
        chef_desc2: "His passion for preserving the rich culinary heritage of Uzbekistan is evident in every plate that leaves our kitchen. From the perfect plov to delicate samsa, each recipe has been passed down through generations.",
        chef_quote: "\"Food is not just nourishment, it's a story of our culture and traditions.\"",
        events_title: "Upcoming Events",
        events_subtitle: "Join us for special dining experiences",
        event1_date: "Every Friday",
        event1_title: "Traditional Music Night",
        event1_desc: "Enjoy live performances of Uzbek folk music while you dine. Featuring traditional instruments like the dutar and doira.",
        event2_date: "October 15",
        event2_title: "Plov Festival",
        event2_desc: "Celebrate the national dish of Uzbekistan with a special menu featuring 5 different regional variations of plov.",
        event3_date: "November 5",
        event3_title: "Wine Pairing Dinner",
        event3_desc: "A curated 5-course menu with perfectly paired wines from Central Asia and beyond.",
        event_book: "Reserve Table",
        testimonials_title: "What Our Guests Say",
        testimonial1_text: "\"The food at Khiva Saroy transported me back to my grandmother's kitchen in Tashkent. The flavors are authentic and the atmosphere is warm and inviting.\"",
        testimonial1_author: "- Aziza R.",
        testimonial2_text: "\"We celebrated our anniversary here and the staff went above and beyond to make it special. The plov was the best I've had outside of Uzbekistan!\"",
        testimonial2_author: "- Mark T.",
        testimonial3_text: "\"The shashlik was perfectly grilled and the samsa brought back childhood memories. Can't wait to come back with my family!\"",
        testimonial3_author: "- Nodira S.",
        contact_title: "Contact Us",
        contact_subtitle: "We'd love to hear from you",
        contact_getintouch: "Get in Touch",
        contact_address: "Address",
        contact_address_value: "123 Central Avenue, Tashkent, Uzbekistan",
        contact_phone: "Phone",
        contact_phone_value: "+998 71 123 4567",
        contact_email: "Email",
        contact_email_value: "info@khivasaroy.com",
        contact_hours: "Opening Hours",
        contact_hours_value: "Monday - Sunday: 11:00 AM - 11:00 PM",
        contact_sendmessage: "Send us a Message",
        contact_name_placeholder: "Your Name",
        contact_email_placeholder: "Your Email",
        contact_subject_placeholder: "Subject",
        contact_message_placeholder: "Your Message",
        contact_send: "Send Message",
        footer_restaurant: "Khiva Saroy",
        footer_desc: "Experience the authentic taste of Uzbekistan in the heart of the city. Traditional recipes, warm hospitality, and an unforgettable dining experience.",
        footer_quicklinks: "Quick Links",
        footer_contact: "Contact Info",
        footer_address: "123 Central Avenue, Tashkent",
        footer_phone: "+998 71 123 4567",
        footer_email: "info@khivasaroy.com",
        footer_hours: "Opening Hours",
        footer_hours1: "Monday - Thursday: 11:00 AM - 10:00 PM",
        footer_hours2: "Friday - Saturday: 11:00 AM - 11:00 PM",
        footer_hours3: "Sunday: 12:00 PM - 9:00 PM",
        footer_copyright: "© 2023 Khiva Saroy Restaurant. All rights reserved.",
        modal_title: "Make a Reservation",
        modal_name: "Full Name",
        modal_email: "Email",
        modal_phone: "Phone Number",
        modal_date: "Date",
        modal_time: "Time",
        modal_time_select: "Select Time",
        modal_guests: "Number of Guests",
        modal_guests_select: "Select Guests",
        modal_guest1: "1 Person",
        modal_guest2: "2 People",
        modal_guest3: "3 People",
        modal_guest4: "4 People",
        modal_guest5: "5 People",
        modal_guest6: "6 People",
        modal_guest7: "7 People",
        modal_guest8: "8 People",
        modal_guest9: "9+ People",
        modal_requests: "Special Requests",
        modal_book: "Book Now",
        modal_success: "Your reservation has been submitted successfully! We'll contact you shortly to confirm."
    },
    ru: {
        restaurant_name: "Khiva Saroy",
        nav_home: "Главная",
        nav_about: "О Нас",
        nav_menu: "Меню",
        nav_gallery: "Галерея",
        nav_events: "Мероприятия",
        nav_contact: "Контакты",
        nav_reservation: "Забронировать",
        hero_title: "Ресторан Khiva Saroy",
        hero_subtitle: "Мы готовим традиционные узбекские блюда с любовью. Добро пожаловать в наш ресторан!",
        hero_menu: "Посмотреть Меню",
        hero_reservation: "Забронировать Стол",
        about_title: "Наша История",
        about_subtitle: "Традиция и вкус с 1995 года",
        about_welcome: "Добро пожаловать в Khiva Saroy",
        about_desc1: "Основанный в 1995 году, Khiva Saroy приносит аутентичные вкусы Узбекистана на ваш стол. Наши рецепты передавались из поколения в поколение, сохраняя богатое кулинарное наследие Великого Шелкового пути.",
        about_desc2: "Каждое блюдо рассказывает историю традиций, культуры и теплого гостеприимства, которым славится Узбекистан. Наши повара используют только лучшие ингредиенты для создания незабываемых впечатлений от ужина.",
        about_feature1: "Аутентичные Рецепты",
        about_feature2: "Свежие Ингредиенты",
        about_feature3: "Награжденный",
        offers_title: "Специальные Предложения",
        offers_subtitle: "Воспользуйтесь нашими эксклюзивными предложениями и акциями",
        offer1_title: "Обед в Будни",
        offer1_desc: "Наслаждайтесь скидкой 20% на все позиции обеденного меню с понедельника по пятницу с 11:00 до 15:00",
        offer2_title: "Вино и Ужин в Среду",
        offer2_desc: "Скидка 50% на выбранные бутылки вина с любым основным блюдом каждую среду",
        offer3_title: "День Рождения",
        offer3_desc: "Бесплатный десерт для именинников в компании от 4 человек",
        offer_book: "Забронировать",
        menu_title: "Наше Меню",
        menu_subtitle: "Откройте для себя аутентичные вкусы Узбекистана",
        menu_all: "Все",
        menu_appetizers: "Закуски",
        menu_main: "Основные Блюда",
        menu_desserts: "Десерты",
        menu_drinks: "Напитки",
        gallery_title: "Наша Галерея",
        gallery_subtitle: "Визуальное путешествие по нашему ресторану, блюдам и мероприятиям",
        gallery_all: "Все",
        gallery_food: "Еда",
        gallery_interior: "Интерьер",
        gallery_events: "Мероприятия",
        gallery_item1_title: "Традиционный Плов",
        gallery_item1_desc: "Особое блюдо из баранины, риса, моркови и специй",
        gallery_item2_title: "Главный Зал",
        gallery_item2_desc: "Современный интерьер в стиле хивинской архитектуры",
        gallery_item3_title: "Самса",
        gallery_item3_desc: "Традиционная выпечка с мясом и луком",
        gallery_item4_title: "Вечер Традиционной Музыки",
        gallery_item4_desc: "Концерты узбекской народной музыки каждую пятницу",
        chef_title: "Познакомьтесь с Нашим Шеф-Поваром",
        chef_desc1: "Шеф-повар Алимардон имеет более 20 лет опыта в традиционной узбекской кухне. Обучался кулинарному искусству в Ташкенте, он привносит аутентичные вкусы и техники в каждое блюдо.",
        chef_desc2: "Его страсть к сохранению богатого кулинарного наследия Узбекистана проявляется в каждой тарелке, выходящей с нашей кухни. От идеального плова до нежной самсы, каждый рецепт передавался из поколения в поколение.",
        chef_quote: "\"Еда - это не просто питание, это история нашей культуры и традиций.\"",
        events_title: "Предстоящие Мероприятия",
        events_subtitle: "Присоединяйтесь к нам для особых впечатлений от ужина",
        event1_date: "Каждую Пятницу",
        event1_title: "Вечер Традиционной Музыки",
        event1_desc: "Наслаждайтесь живыми выступлениями узбекской народной музыки во время ужина. С традиционными инструментами, такими как дутар и дойра.",
        event2_date: "15 Октября",
        event2_title: "Фестиваль Плова",
        event2_desc: "Отпразднуйте национальное блюдо Узбекистана с особым меню, включающим 5 различных региональных вариаций плова.",
        event3_date: "5 Ноября",
        event3_title: "Ужин с Сопутствием Вин",
        event3_desc: "Кураторское 5-блюдное меню с идеально подобранными винами из Центральной Азии и не только.",
        event_book: "Забронировать Стол",
        testimonials_title: "Что Говорят Наши Гости",
        testimonial1_text: "\"Еда в Khiva Saroy перенесла меня обратно на кухню моей бабушки в Ташкенте. Вкусы аутентичны, а атмосфера теплая и привлекательная.\"",
        testimonial1_author: "- Азиза Р.",
        testimonial2_text: "\"Мы отпраздновали здесь нашу годовщину, и персонал сделал все возможное, чтобы сделать это особенным. Плов был лучшим, что я пробовал за пределами Узбекистана!\"",
        testimonial2_author: "- Марк Т.",
        testimonial3_text: "\"Шашлык был идеально приготовлен на гриле, а самса вернула детские воспоминания. Не могу дождаться, чтобы вернуться с семьей!\"",
        testimonial3_author: "- Нодира С.",
        contact_title: "Свяжитесь с Нами",
        contact_subtitle: "Мы будем рады услышать от вас",
        contact_getintouch: "Свяжитесь с Нами",
        contact_address: "Адрес",
        contact_address_value: "123 Центральный Проспект, Ташкент, Узбекистан",
        contact_phone: "Телефон",
        contact_phone_value: "+998 71 123 4567",
        contact_email: "Email",
        contact_email_value: "info@khivasaroy.com",
        contact_hours: "Часы Работы",
        contact_hours_value: "Понедельник - Воскресенье: 11:00 - 23:00",
        contact_sendmessage: "Отправьте нам Сообщение",
        contact_name_placeholder: "Ваше Имя",
        contact_email_placeholder: "Ваш Email",
        contact_subject_placeholder: "Тема",
        contact_message_placeholder: "Ваше Сообщение",
        contact_send: "Отправить Сообщение",
        footer_restaurant: "Khiva Saroy",
        footer_desc: "Почувствуйте аутентичный вкус Узбекистана в сердце города. Традиционные рецепты, теплое гостеприимство и незабываемые впечатления от ужина.",
        footer_quicklinks: "Быстрые Ссылки",
        footer_contact: "Контактная Информация",
        footer_address: "123 Центральный Проспект, Ташкент",
        footer_phone: "+998 71 123 4567",
        footer_email: "info@khivasaroy.com",
        footer_hours: "Часы Работы",
        footer_hours1: "Понедельник - Четверг: 11:00 - 22:00",
        footer_hours2: "Пятница - Суббота: 11:00 - 23:00",
        footer_hours3: "Воскресенье: 12:00 - 21:00",
        footer_copyright: "© 2023 Ресторан Khiva Saroy. Все права защищены.",
        modal_title: "Забронировать Стол",
        modal_name: "Полное Имя",
        modal_email: "Email",
        modal_phone: "Номер Телефона",
        modal_date: "Дата",
        modal_time: "Время",
        modal_time_select: "Выберите Время",
        modal_guests: "Количество Гостей",
        modal_guests_select: "Выберите Гостей",
        modal_guest1: "1 Человек",
        modal_guest2: "2 Человека",
        modal_guest3: "3 Человека",
        modal_guest4: "4 Человека",
        modal_guest5: "5 Человек",
        modal_guest6: "6 Человек",
        modal_guest7: "7 Человек",
        modal_guest8: "8 Человек",
        modal_guest9: "9+ Человек",
        modal_requests: "Особые Пожелания",
        modal_book: "Забронировать",
        modal_success: "Ваш заказ был успешно отправлен! Мы свяжемся с вами в ближайшее время для подтверждения."
    }
};

// Menu Data
const menuItems = [
    {
        id: 1,
        name: "Somsa",
        category: "appetizers",
        price: "$8.99",
        description: "An'anaviy pishirilgan pishiriqlar ziravorli go'sht va piyoz bilan to'ldirilgan",
        image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "An'anaviy Osh",
        category: "main",
        price: "$16.99",
        description: "Qo'y go'shti, guruch, sabzi va xushbo'y ziravorlar bilan tayyorlangan maxsus taom",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "Qo'y Go'shti Shashlik",
        category: "main",
        price: "$18.99",
        description: "An'anaviy ziravorlarda marinadlangan shiral grilda pishirilgan qo'y go'shti shashliklari",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "Halva",
        category: "desserts",
        price: "$6.99",
        description: "Kunjut pastasi va asaldan tayyorlangan an'anaviy shirinlik",
        image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        name: "Manti",
        category: "main",
        price: "$12.99",
        description: "Ziravorli go'sht va piyoz bilan to'ldirilgan bug'doy dumplari",
        image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        name: "Lag'mon",
        category: "main",
        price: "$14.99",
        description: "Qo'lda tortilgan lag'mon sabzavotlar va mol go'shti bilan boy bulyonda",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 7,
        name: "Chak-Chak",
        category: "desserts",
        price: "$5.99",
        description: "Xamir va asaldan tayyorlangan shirin pishiriq, tatar delicacysi",
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 8,
        name: "Yashil Choy",
        category: "drinks",
        price: "$3.99",
        description: "An'anaviy Markaziy Osiyo yashil choyi quritilgan mevalar bilan",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    }
];

// Gallery Data
const galleryItems = [
    {
        id: 1,
        category: "food",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=781&q=80",
        title: "An'anaviy Osh",
        description: "Qo'y go'shti, guruch, sabzi va ziravorlardan tayyorlangan maxsus taom"
    },
    {
        id: 2,
        category: "interior",
        image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
        title: "Asosiy Zal",
        description: "Xiva me'moriy uslubida bezatilgan zamonaviy interyer"
    },
    {
        id: 3,
        category: "food",
        image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        title: "Somsa",
        description: "Go'sht va piyoz bilan to'ldirilgan an'anaviy pishiriq"
    },
    {
        id: 4,
        category: "events",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80",
        title: "An'anaviy Musiqa Kechasi",
        description: "Har juma kuni o'zbek xalq musiqasi kontsertlari"
    },
    {
        id: 5,
        category: "interior",
        image: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
        title: "Maxsus Zal",
        description: "Maxsus tadbirlar uchun intim muhit"
    },
    {
        id: 6,
        category: "food",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=735&q=80",
        title: "Shashlik",
        description: "Shiral grilda pishirilgan go'sht shashliklari, Markaziy Osiyo maxsus taomi"
    },
    {
        id: 7,
        category: "events",
        image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        title: "Oshpazlik Darsi",
        description: "Bosh oshpazimiz bilan an'anaviy taomlarni tayyorlashni o'rganing"
    },
    {
        id: 8,
        category: "interior",
        image: "https://images.unsplash.com/photo-1559325612-2c4c88353ff6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        title: "Tashqi Ayvon",
        description: "G'zal bog' manzarasi bilan ochiq havoda ovqatlanish"
    }
];

// Loading Screen
document.addEventListener('DOMContentLoaded', function() {
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingText = document.getElementById('loadingText');
    
    // Simulate loading process
    let progress = 0;
    const loadingInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(loadingInterval);
            
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                initializePage();
            }, 500);
        }
        
        const texts = {
            uz: [
                "Yuklanmoqda...",
                "Tayyorlanmoqda...",
                "Qiziqarli narsalar kutyapti...",
                "Tez orada tayyor bo'ladi..."
            ],
            en: [
                "Loading...",
                "Preparing...",
                "Interesting things are waiting...",
                "Will be ready soon..."
            ],
            ru: [
                "Загрузка...",
                "Подготовка...",
                "Интересные вещи ждут...",
                "Скоро будет готово..."
            ]
        };
        
        const currentLang = document.querySelector('.lang-btn.active')?.getAttribute('data-lang') || 'uz';
        loadingText.textContent = texts[currentLang][Math.floor(Math.random() * texts[currentLang].length)];
    }, 300);
});

// Initialize page after loading
function initializePage() {
    initializeClock();
    initializeCursor();
    initializeMobileMenu();
    initializeLanguageSwitcher();
    initializeMenu();
    initializeGallery();
    initializeModal();
    initializeContactForm();
    initializeBackToTop();
    initializeSmoothScrolling();
}

// Clock Functionality
function initializeClock() {
    const clockElement = document.getElementById('clock');
    
    function updateClock() {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const seconds = now.getSeconds().toString().padStart(2, '0');
        
        clockElement.textContent = `${hours}:${minutes}:${seconds}`;
    }
    
    updateClock();
    setInterval(updateClock, 1000);
}

// Custom Cursor
function initializeCursor() {
    const cursor = document.getElementById('cursor');
    let trails = [];
    
    // Create cursor trails
    for (let i = 0; i < 5; i++) {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        document.body.appendChild(trail);
        trails.push({
            element: trail,
            x: 0,
            y: 0,
            delay: i * 0.05
        });
    }
    
    document.addEventListener('mousemove', (e) => {
        // Update main cursor
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        // Update trails with delay
        trails.forEach((trail, index) => {
            setTimeout(() => {
                trail.element.style.left = e.clientX + 'px';
                trail.element.style.top = e.clientY + 'px';
                trail.element.style.opacity = '0.7';
                
                // Fade out trail
                setTimeout(() => {
                    trail.element.style.opacity = '0';
                }, 300);
            }, index * 50);
        });
    });
    
    // Cursor effects on hover
    const interactiveElements = document.querySelectorAll('a, button, .gallery-item, .menu-item, .offer-card, .event-card');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            cursor.style.backgroundColor = 'var(--accent)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.backgroundColor = 'var(--primary)';
        });
    });
}

// Mobile Menu Toggle
function initializeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.innerHTML = navMenu.classList.contains('active') ? 
                '<i class="fas fa-times"></i>' : 
                '<i class="fas fa-bars"></i>';
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                navMenu.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    }
}

// Language Switcher - FIXED VERSION
function initializeLanguageSwitcher() {
    const langButtons = document.querySelectorAll('.lang-btn');
    let currentLang = localStorage.getItem('selectedLanguage') || 'uz';
    
    // Set initial active button
    langButtons.forEach(btn => {
        if (btn.getAttribute('data-lang') === currentLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Apply initial translation
    changeLanguage(currentLang);
    
    langButtons.forEach(button => {
        button.addEventListener('click', () => {
            const lang = button.getAttribute('data-lang');
            
            // Update active button
            langButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Change language
            changeLanguage(lang);
            currentLang = lang;
            
            // Save to localStorage
            localStorage.setItem('selectedLanguage', lang);
        });
    });
    
    function changeLanguage(lang) {
        const elements = document.querySelectorAll('[data-translate]');
        
        elements.forEach(element => {
            const key = element.getAttribute('data-translate');
            if (translations[lang] && translations[lang][key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translations[lang][key];
                } else if (element.tagName === 'OPTION') {
                    element.textContent = translations[lang][key];
                } else {
                    element.textContent = translations[lang][key];
                }
            }
        });
        
        // Update menu items if they exist
        if (document.getElementById('menuItemsContainer').children.length > 0) {
            initializeMenu();
        }
    }
}

// Initialize Menu
function initializeMenu() {
    const menuContainer = document.getElementById('menuItemsContainer');
    if (!menuContainer) return;
    
    menuContainer.innerHTML = '';
    
    menuItems.forEach(item => {
        const menuItemElement = document.createElement('div');
        menuItemElement.className = 'menu-item';
        menuItemElement.setAttribute('data-category', item.category);
        
        menuItemElement.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="menu-item-img">
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <h3>${item.name}</h3>
                    <span class="menu-item-price">${item.price}</span>
                </div>
                <p class="menu-item-desc">${item.description}</p>
                <button class="add-to-cart">Buyurtma Berish</button>
            </div>
        `;
        
        menuContainer.appendChild(menuItemElement);
    });
    
    // Add event listeners to menu category buttons
    const menuCategoryButtons = document.querySelectorAll('.menu-category-btn');
    menuCategoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            menuCategoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            filterMenuItems(category);
        });
    });
    
    // Add event listeners to add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const menuItem = this.closest('.menu-item');
            const itemName = menuItem.querySelector('h3').textContent;
            const itemPrice = menuItem.querySelector('.menu-item-price').textContent;
            
            // Show confirmation
            const originalText = this.textContent;
            this.textContent = 'Qo\'shildi!';
            this.style.background = '#4CAF50';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.background = '';
            }, 2000);
            
            // In a real implementation, you would add the item to a cart object
            console.log(`Added ${itemName} - ${itemPrice} to cart`);
        });
    });
}

// Filter Menu Items
function filterMenuItems(category) {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

// Initialize Gallery
function initializeGallery() {
    const galleryContainer = document.getElementById('galleryContainer');
    if (!galleryContainer) return;
    
    galleryContainer.innerHTML = '';
    
    galleryItems.forEach(item => {
        const galleryItemElement = document.createElement('div');
        galleryItemElement.className = 'gallery-item';
        galleryItemElement.setAttribute('data-category', item.category);
        
        galleryItemElement.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="gallery-overlay">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            </div>
        `;
        
        galleryContainer.appendChild(galleryItemElement);
    });
    
    // Add event listeners to gallery category buttons
    const galleryCategoryButtons = document.querySelectorAll('.category-btn');
    galleryCategoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            galleryCategoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            filterGalleryItems(filterValue);
        });
    });
}

// Filter Gallery Items
function filterGalleryItems(filterValue) {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Modal functionality
function initializeModal() {
    const bookingModal = document.getElementById('bookingModal');
    const closeModal = document.getElementById('closeModal');
    const bookingForm = document.getElementById('bookingForm');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const successMessage = document.getElementById('successMessage');
    
    if (!bookingModal || !closeModal || !bookingForm) return;
    
    // Open modal when reservation buttons are clicked
    document.querySelectorAll('a[href="#reservation"], #reservationBtn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            bookingModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close modal
    closeModal.addEventListener('click', function() {
        bookingModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === bookingModal) {
            bookingModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Form submission
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        if (loadingSpinner) loadingSpinner.style.display = 'flex';
        
        // Simulate API call
        setTimeout(function() {
            if (loadingSpinner) loadingSpinner.style.display = 'none';
            if (successMessage) successMessage.style.display = 'block';
            bookingForm.reset();
            
            setTimeout(function() {
                if (successMessage) successMessage.style.display = 'none';
                bookingModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }, 3000);
        }, 2000);
    });
    
    // Set minimum date for reservation to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
}

// Contact form submission
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Xabaringiz uchun rahmat! Tez orada siz bilan bog\'lanamiz.');
            contactForm.reset();
        });
    }
}

// Back to top button
function initializeBackToTop() {
    const backToTopButton = document.getElementById('backToTop');
    
    if (!backToTopButton) return;
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.style.display = 'flex';
        } else {
            backToTopButton.style.display = 'none';
        }
    });
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Smooth scrolling for navigation links
function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                window.scrollTo({
                    top: targetElement.offsetTop - headerHeight,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Handle window resize
window.addEventListener('resize', function() {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768) {
        const navMenu = document.getElementById('navMenu');
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        if (navMenu && mobileMenuBtn) {
            navMenu.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
    }
});