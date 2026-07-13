// TESTIMONIAL SWIPER
var swiper = new Swiper(".testimonials-swiper", {
    slidesPerView: 2,
    slidesPerGroup: 3,
    spaceBetween: 20,
    loop: true,
    breakpoints: {
        378: {
            slidesPerView: 1,
            spaceBetween: 35,
        },
        576: {
            slidesPerView: 1,
            spaceBetween: 10,
        },
        768: {
            slidesPerView: 1,
            spaceBetween: 10,
        },
        992: {
            slidesPerView: 2,
            spaceBetween: 10,
        },
        1200: {
            slidesPerView: 2,
            spaceBetween: 10,
        },
        1400: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
    },
});

// LANGUAGE BUTTON
function changeLanguage(lang) {
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const keys = element.dataset.i18n.split(".");
        let value = translations[lang];
        keys.forEach((key) => {
            value = value[key];
        });
        element.textContent = value;
    });
}
const langBtn = document.querySelector("#langBtn");
const langMenu = document.querySelector("#langMenu");
langBtn.addEventListener("click", () => {
    langMenu.classList.toggle("hidden");
});

document.querySelectorAll("#langMenu li").forEach((item) => {
    item.addEventListener("click", () => {
        const lang = item.dataset.lang;
        changeLanguage(lang);
        langBtn.innerHTML = lang.toUpperCase() + "▽";
        langMenu.classList.add("hidden");
    });
});

// MENU BUTTON FOR RESPONSIVE
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");

    if (menu.classList.contains("active")) {
        menuBtn.innerHTML = "✕";
    } else {
        menuBtn.innerHTML = "☰";
    }
});

// LANGUAGE
const translations = {
    en: {
        header: {
            callBtn: "Call - 123 456 789",
            reservationBtn: "Reservation",
            menu_home: "Home",
            menu_aboutUs: "About Us",
            menu_ourMenu: "Our Menu",
            menu_pages: "Pages",
            menu_blog: "Blog",
            menu_contactUs: "Contact Us",
        },

        section1: {
            introduction_title: "Welcome to Restaurant",
            introduction_text:
                "The people, food and the prime locations make the perfect place good friends & family to come together and have great time.",
            introduction_menuBtn: "View Menu",
        },

        section2: {
            location_locateUs: "Locate Us",
            location_locateUs_p: "Riverside 25, San Diego, California",

            location_openHours: "Open Hours",
            location_openHours_p: "Mon To Fri 9:00 AM - 9:00 PM",

            location_reservation: "Reservation",
            location_reservation_p: "restaurantate@gmail.com",
        },

        section3: {
            story_title: "The Delicious Story",
            story_text:
                " The people, food and the prime locations make the perfect place for the friends & family to come together and have great time.",
            story_story1: " Plan for this restaurant to deliver healthy food.",
            story_story2: "Happily in the fourth year by fulfill the motto.",
        },

        section4: {
            menu: "MENU",
            menu_title: " Try Our Special Dishes",
            menu_text:
                "Every time you perfectly dine with us, it should happy for great inspired food in an environment designed with individual touches unique to the local area.",
            button: "See all dishes",
            starters: " Starters",
            foodName1: " Raw Scallops from Erquy",
            foodName1_p: "Shuck the scallop to that used for oysters",
            foodName2: "Spring Roll",
            foodName2_p: "Add oil to a hot pan spring onion whites",
            foodName3: "French Onion Soup",
            foodName3_p: "Wheat flour, apple cider vinegar, bread",
            foodName4: "Tomato Bruschetta",
            foodName4_p: "Bread, olive oil, garlic, black pepper",
            mainDish: "Main Dish",
            foodName5: "Grilled Salmon with Dill Sauce",
            foodName5_p: "Brown sugar, salmon fillet, Dijon mustard",
            foodName6: "Roast Beef with Vegetable",
            foodName6_p: "Green beans, rib eye, olive oil, beef",
            foodName7: "Marrkesh Vegetetarian Curry",
            foodName7_p: "Sweet potato, eggplant, garbanzo bean",
            foodName8: "Spicy Vegan Potato Curry",
            foodName8_p: "Coconut milk, beans, potatoes, curry powder",
            desserts: "Desserts",
            foodName9: "Apple Pie with Cream",
            foodName9_p: "Whipping cream, egg white, cinnamon",
            foodName10: "Lemon Meringue Pie",
            foodName10_p: "Frozen pie crust, meringue, lemon",
        },

        section5: {
            testimonial: "TESTIMONIAL",
            testimonial_title: "Our Clients Say",
            testimonial_text:
                "We love to hear from customers, so please leave a comment or say hello in an email.",
        },

        section7: {
            offers: "OFFERS",
            offers_title: "Our Offer dishes",
            offers_text:
                " Our chefs create melt-in-your-mouth dishes that'll satiate even the fussiest eaters now the dishes are in offers use it based on hunger.",
            offers_span1: "50% OFFER GOING",
            offers_span2: "50% OFFER GOING",
            offers_chicken: "Chicken Burger",
            offers_chicken_p:
                " Chicken burger with the tasty toppings and leaves.",
            offers_pizza: "Chicken Pizza",
            offers_pizza_p:
                "Pizza with multiple flavor and the toping are mixed.",
        },

        section8: {
            popularDishes: "Popular Dishes",
            popularDishes_p:
                "There is a game between the waiters in restaurant to see who serves the food to each table fastest. That led to attempting the Guinness Record.",
            chickenFood: "Chicken Manjoori",
            chickenFood_p:
                " Dish relished by all age groups as a starter dish at parties.",
            hotdog: "Hotdog",
            hotdog_p:
                "Grilled sausage served in the slit of a partially sliced bun.",
            salmon: "Fresh Salmon",
            salmon_p:
                "Beat the health blues with our Super Immune Blue Juice Recipe.",
            burger: "Veg Burger",
            burger_p: "Burgers may be made from ingredients like beans.",
        },

        section9: {
            whatWeOffer: "WHAT WE OFFER",
            service_title: "Our Great Services",
            service_text:
                "The atmosphere set the stage. It’s about more than just a dining room away from your home. food takes the spotlight as guests.",
            service_hours: "Opened 24/7",
            service_menus: "Special Menus",
            service_delivery: "Home Delivery",
        },

        section10: {
            blog: "BLOG",
            news_title: "Be First Who Read News",
            news_text:
                "Explore the latest stories about our dishes, offers,events and future plans here.",
            delicious: "DELICIOUS",
            data1: "MARCH 19, 2022",
            box_title: "The Legend of US Cuisine: The Story of Hungry People",
            box_text:
                "Capitalize on low-hanging fruit to identify a ballpark value added matrix economically and the creative activity to beta test override the food quality.",
            cooking: "COOKING",
            box_title2:
                "The Most Popular Delicious Food of Mediterranean Cuisine",
            box_text2:
                "Strategies on low-hanging fruit to identify a ballpark value added matrix economically and the creative activity to beta test override the food quality.",
        },

        section11: {
            reservation: "RESERVATION",
            reservation_title: "Book Your Table",
            reservation_button: "Book A Table",
        },

        footer: {
            footer_text:
                " Join our mailing list for updates, Get news & offers events.",
            contact: "CONTACT",
            contact_p: "Rue Dalou, 75015 Paris",
            subscribe: "Subscribe",
            working_hours: "WORKING HOURS",
            mon_fri: "Mon – Fri:",
            sat: "Sat:",
            sun: "Sun:",
            time1: "7.00am – 6.00pm",
            time3: "8.00am – 6.00pm",
        },
    },

    uz: {
        header: {
            callBtn: "Chaqiruv - 123 456 789",
            reservationBtn: "Band qilish",
            menu_home: "Uy",
            menu_aboutUs: "Biz haqda",
            menu_ourMenu: "Menyular",
            menu_pages: "Sahifalar",
            menu_blog: "Blog",
            menu_contactUs: "Biz bilan bog`lanish",
        },

        section1: {
            introduction_title: "Restoranga xush kelibsiz",
            introduction_text:
                "Odamlar, mazali taomlar va qulay joylashuv bu maskanni do‘stlar hamda oila a'zolari bir joyga jam bo‘lib, maroqli vaqt o'tkazishlari uchun mukammal joyga aylantiradi.",
            introduction_menuBtn: "Menyuni ko'rish",
        },

        section2: {
            location_locateUs: "Bizning manzilimiz",
            location_locateUs_p: "Riverside 25, San-Diego, Kaliforniya",

            location_openHours: "Ish vaqti",
            location_openHours_p: "Dushanbadan jumagacha 09:00 - 21:00",

            location_reservation: "Bron qilish",
            location_reservation_p: "restaurantate@gmail.com",
        },

        section3: {
            story_title: "Mazali Hikoya",
            story_text:
                "Odamlar, mazali taomlar va qulay joylashuv bu maskanni do‘stlar va oila a'zolari bir joyga jam bo‘lib, maroqli vaqt o'tkazishlari uchun mukammal joyga aylantiradi.",
            story_story1:
                "Ushbu restoran uchun sog‘lom taomlar taqdim etish rejasi.",
            story_story2:
                "To‘rt yildan buyon shiorimizni muvaffaqiyat bilan amalga oshirib kelmoqdamiz.",
        },

        section4: {
            menu: "MENYU",
            menu_title: "Maxsus taomlarimizni tatib ko‘ring",
            menu_text:
                "Har safar restoranimizda ovqatlanganda, siz mahalliy hududga xos bezaklar bilan yaratilgan shinam muhitda, ilhom bilan tayyorlangan mazali taomlardan zavqlanasiz.",
            button: "Hammasini ko`rish",
            starters: "Gazaklar",
            foodName1: "Erquydan keltirilgan yangi skalloplar",
            foodName1_p:
                "Ustritsalarni ochish usuliga o`xshab taroqchani skallopni oching.",
            foodName2: "Bahorgi Rulet",
            foodName2_p:
                "Qizigan tovaga yog' quying va ko'k piyozning oq qismini qo'shing.",
            foodName3: "Fransuz piyoz sho`rvasi",
            foodName3_p: "Bug'doy uni, olma sirkasi, non",
            foodName4: "Pomidorli brusketta",
            foodName4_p: "Non, zaytun moyi, sarimsoq, qora murch",
            mainDish: "Asosiy Taom",
            foodName5: "Ukrop sousli grillda pishirilgan losos",
            foodName5_p: "Jigarrang shakar, losos filesi, Dijon xantali",
            foodName6: "Sabzavotli qovurilgan mol go‘sht",
            foodName6_p: "Yashil loviya, zaytun moyi, mol go‘shti",
            foodName7: "Marrakesh usulidagi vegetarian karri",
            foodName7_p: "Shirin kartoshka, baqlajon, no‘xat",
            foodName8: "Achchiq vegan kartoshkali karri",
            foodName8_p: "Cocos suti, loviya, kartoshka, karri kukuni",
            desserts: "Shirinliklar",
            foodName9: "Qaymoqli Olmali Pirog",
            foodName9_p: "Ko'pirtirilgan qaymoq, tuxum oqi, dolchin",
            foodName10: "Limonli Merenjali Pirog",
            foodName10_p: "Muzlatilgan pirog xamiri, merenge, limon",
        },

        section5: {
            testimonial: "MIJOZLAR",
            testimonial_title: "Mijozlarimiz Fikri",
            testimonial_text:
                "Biz mijozlar fikrini eshitishni yaxshi ko'ramiz. Shuning uchun izoh qoldiring yoki bizga elektron pochta orqali salom yo'llang.",
        },

        section7: {
            offers: "TAKLIFLAR",
            offers_title: "Maxsus Taklifdagi Taomlarimiz",
            offers_text:
                "Oshpazlarimiz hatto eng nozik did egalarini ham mamnun etadigan, og‘izda erib ketadigan mazali taomlarni tayyorlaydi. Ushbu taomlar hozir maxsus chegirmada.",
            offers_span1: "50% CHEGIRMA",
            offers_span2: "50% CHEGIRMA",
            offers_chicken: "Tovuqli Burger",
            offers_chicken_p:
                "Mazali qo‘shimchalar va yangi salat barglari bilan tayyorlangan tovuqli burger.",
            offers_pizza: "Tovuqli Pitsa",
            offers_pizza_p:
                "Turli xil ta'mlar va boy masalliqlar bilan tayyorlangan pitsa.",
        },

        section8: {
            popularDishes: "Mashhur Taomlar",
            popularDishes_p:
                "Restoranda ofitsiantlar o'rtasida qaysi biri taomni mijozlar stoliga eng tez yetkazishi bo'yicha musobaqa o'tkaziladi. Bu hatto Ginnes rekordini o'rnatishga urinishga ham sabab bo'lgan.",
            chickenFood: "Chicken Manjoori",
            chickenFood_p:
                "Har qanday yoshdagilar sevib iste'mol qiladigan, ziyofatlar uchun ajoyib gazak taomi.",
            hotdog: "Xot-Dog",
            hotdog_p:
                "Yarim kesilgan bulochkada grilda pishirilgan sosiska bilan tayyorlanadi.",
            salmon: "Yangi Losos",
            salmon_p:
                "Sog'lom turmush tarzingizni qo'llab-quvvatlaydigan ajoyib yangi losos taomi.",
            burger: "Sabzavotli Burger",
            burger_p:
                "Burger loviya va boshqa foydali sabzavotlardan tayyorlanishi mumkin.",
        },

        section9: {
            whatWeOffer: "BIZ NIMANI TAKLIF QILAMIZ",
            service_title: "Ajoyib Xizmatlarimiz",
            service_text:
                "Muhit hamma narsaga o'zgacha kayfiyat bag'ishlaydi. Bu shunchaki uydan tashqaridagi ovqatlanish joyi emas, balki mehmonlar e'tibor markazida bo'ladigan mazali taomlar maskanidir.",
            service_hours: "24/7 Ochiq",
            service_menus: "Maxsus Menyular",
            service_delivery: "Yetkazib Berish",
        },

        section10: {
            blog: "BLOG",
            news_title: "Yangiliklarni Birinchi Bo'lib O'qing",
            news_text:
                "Bu yerda taomlarimiz, maxsus takliflarimiz, tadbirlarimiz va kelajakdagi rejalarimiz haqidagi eng so'nggi yangiliklar bilan tanishing.",
            delicious: "MAZALI",
            data1: "19-MART, 2022",
            box_title: "AQSh Oshxonasining Afsonasi: Hungry People Hikoyasi",
            box_text:
                "Samarali strategiyalar va ijodiy yondashuvlar yordamida yangi imkoniyatlarni aniqlang hamda taomlar sifatini yanada oshiring.",
            cooking: "PAZANDACHILIK",
            box_title2:
                "O'rta Yer Dengizi Oshxonasining Eng Mashhur Mazali Taomlari",
            box_text2:
                "Samarali strategiyalar va ijodiy faoliyat orqali yangi imkoniyatlarni aniqlang hamda taomlar sifatini yanada yaxshilang.",
        },

        section11: {
            reservation: "BAND QILISH",
            reservation_title: "Stolingizni Band Qiling",
            reservation_button: "Stol Band Qilish",
        },

        footer: {
            footer_text:
                "Yangiliklar, maxsus takliflar va tadbirlardan xabardor bo'lish uchun obuna bo'ling.",
            contact: "ALOQA",
            contact_p: "Rue Dalou, 75015 Parij",
            subscribe: "Obuna Bo'lish",
            working_hours: "ISH VAQTI",
            mon_fri: "Du – Jum:",
            sat: "Shan:",
            sun: "Yak:",
            time1: "07:00 – 18:00",
            time3: "08:00 – 18:00",
        },
    },

    ru: {
        header: {
            callBtn: "Вызов - 123 456 789",
            reservationBtn: "Бронирование",
            menu_home: "Главная",
            menu_aboutUs: "О нас",
            menu_ourMenu: "Меню",
            menu_pages: "Страницы",
            menu_blog: "Блог",
            menu_contactUs: "Контакты",
        },

        section1: {
            introduction_title: "Добро пожаловать в ресторан",
            introduction_text:
                "Люди, вкусная еда и удобное расположение делают это место идеальным для того, чтобы друзья и семья собирались вместе и прекрасно проводили время.",
            introduction_menuBtn: "Посмотреть меню",
        },

        section2: {
            location_locateUs: "Наше местоположение",
            location_locateUs_p: "Риверсайд, 25, Сан-Диего, Калифорния",

            location_openHours: "Часы работы",
            location_openHours_p: "С понедельника по пятницу, с 09:00 до 21:00",

            location_reservation: "Бронирование",
            location_reservation_p: "restaurantate@gmail.com",
        },

        section3: {
            story_title: "Вкусная история",
            story_text:
                "Люди, вкусная еда и удобное расположение делают это место идеальным для того, чтобы друзья и семья собирались вместе и прекрасно проводили время.",
            story_story1:
                "План этого ресторана по предоставлению здорового питания.",
            story_story2:
                "Уже четыре года мы успешно воплощаем наш девиз в жизнь.",
        },

        section4: {
            menu: "МЕНЮ",
            menu_title: "Попробуйте наши фирменные блюда",
            menu_text:
                "Каждый раз, посещая наш ресторан, вы сможете насладиться великолепными блюдами, приготовленными с вдохновением, в уютной атмосфере с уникальными деталями, отражающими местный колорит.",
            button: "Посмотреть всё",
            starters: "Закуски",
            foodName1: "Свежие морские гребешки из Эрки",
            foodName1_p:
                "Откройте морской гребешок так же, как открывают устриц.",
            foodName2: "Спринг-ролл",
            foodName2_p:
                "Налейте масло на разогретую сковороду и добавьте белую часть зелёного лука.",
            foodName3: "Французский луковый суп",
            foodName3_p: "Пшеничная мука, яблочный уксус, хлеб",
            foodName4: "Брускетта с помидорами",
            foodName4_p: "Хлеб, оливковое масло, чеснок, чёрный перец",
            mainDish: "Основное блюдо",
            foodName5: "Лосось на гриле с соусом из укропа",
            foodName5_p: "Коричневый сахар, филе лосося, дижонская горчица",
            foodName6: "Ростбиф с овощами",
            foodName6_p: "Зелёная фасоль, оливковое масло, говядина",
            foodName7: "Вегетарианское карри по-марракешски",
            foodName7_p: "Батат, баклажан, нут",
            foodName8: "Острое веганское картофельное карри",
            foodName8_p: "Кокосовое молоко, фасоль, картофель, порошок карри",
            desserts: "Десерты",
            foodName9: "Яблочный Пирог Со Сливками",
            foodName9_p: "Взбитые сливки, яичный белок, корица",
            foodName10: "Лимонный Пирог С Меренгой",
            foodName10_p: "Замороженная основа для пирога, меренга, лимон",
        },

        section5: {
            testimonial: "ОТЗЫВЫ",
            testimonial_title: "Что говорят наши клиенты",
            testimonial_text:
                "Нам приятно слышать мнение наших клиентов, поэтому, пожалуйста, оставьте комментарий или напишите нам по электронной почте.",
        },

        section7: {
            offers: "ПРЕДЛОЖЕНИЯ",
            offers_title: "Наши блюда по специальному предложению",
            offers_text:
                "Наши шеф-повара готовят блюда, которые буквально тают во рту и понравятся даже самым взыскательным гурманам. Сейчас эти блюда доступны по специальному предложению — выбирайте по своему вкусу и аппетиту.",
            offers_span1: "СКИДКА 50%",
            offers_span2: "СКИДКА 50%",
            offers_chicken: "Куриный Бургер",
            offers_chicken_p:
                "Куриный бургер с аппетитными начинками и свежими листьями салата.",
            offers_pizza: "Куриная Пицца",
            offers_pizza_p:
                "Пицца с разнообразными вкусами и богатым набором начинок.",
        },

        section8: {
            popularDishes: "Популярные Блюда",
            popularDishes_p:
                "В ресторане между официантами проводится соревнование, кто быстрее подаст блюда к столу гостей. Это даже привело к попытке установить рекорд Гиннесса.",
            chickenFood: "Чикен Манджури",
            chickenFood_p:
                "Любимое блюдо людей всех возрастов, которое отлично подходит в качестве закуски на праздниках.",
            hotdog: "Хот-Дог",
            hotdog_p:
                "Жареная на гриле сосиска, подаваемая в слегка надрезанной булочке.",
            salmon: "Свежий Лосось",
            salmon_p:
                "Насладитесь свежим лососем — отличным выбором для здорового питания.",
            burger: "Овощной Бургер",
            burger_p:
                "Бургер может быть приготовлен из фасоли и других полезных ингредиентов.",
        },

        section9: {
            whatWeOffer: "ЧТО МЫ ПРЕДЛАГАЕМ",
            service_title: "Наши Отличные Услуги",
            service_text:
                "Атмосфера создаёт особое настроение. Это не просто место для ужина вне дома — здесь главным становится вкусная еда и приятные впечатления гостей.",
            service_hours: "Открыто 24/7",
            service_menus: "Специальное Меню",
            service_delivery: "Доставка На Дом",
        },

        section10: {
            blog: "БЛОГ",
            news_title: "Читайте Новости Первыми",
            news_text:
                "Узнавайте последние новости о наших блюдах, специальных предложениях, мероприятиях и будущих планах.",
            delicious: "ВКУСНО",
            data1: "19 МАРТА 2022",
            box_title: "Легенда Американской Кухни: История Hungry People",
            box_text:
                "Используйте перспективные возможности и творческий подход для повышения качества блюд и достижения лучших результатов.",
            cooking: "КУЛИНАРИЯ",
            box_title2: "Самые Популярные Блюда Средиземноморской Кухни",
            box_text2:
                "Используйте эффективные стратегии и творческий подход для совершенствования качества блюд и поиска новых возможностей.",
        },

        section11: {
            reservation: "БРОНИРОВАНИЕ",
            reservation_title: "Забронируйте Свой Столик",
            reservation_button: "Забронировать Столик",
        },

        footer: {
            footer_text:
                "Подпишитесь на нашу рассылку, чтобы получать новости, специальные предложения и информацию о мероприятиях.",
            contact: "КОНТАКТЫ",
            contact_p: "Rue Dalou, 75015 Париж",
            subscribe: "Подписаться",
            working_hours: "ЧАСЫ РАБОТЫ",
            mon_fri: "Пн – Пт:",
            sat: "Сб:",
            sun: "Вс:",
            time1: "07:00 – 18:00",
            time3: "08:00 – 18:00",
        },
    },
};
