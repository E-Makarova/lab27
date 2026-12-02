const CATEGORIES = [
    { id: "all", label: "Все" },
    { id: "concert", label: "Концерты" },
    { id: "theatre", label: "Спектакли" },
    { id: "exhibition", label: "Выставки" },
    { id: "cinema", label: "Кино" }
];

const eventsData = [
    {
        id: 1,
        title: "Щелкунчик",
        date: "15 декабря, 19:00",
        venue: "НОВАТ (Театр оперы и балета)",
        price: "от 2 500 ₽",
        category: "theatre",
        categoryLabel: "Спектакль",
        poster: "img/nutcracker.jpg",
        description: "Легендарный балет П. И. Чайковского в двух действиях. Классическая постановка на главной сцене Сибири с живым симфоническим оркестром."
    },
    {
        id: 2,
        title: "Большой зимний рок-фестиваль",
        date: "18 декабря, 20:00",
        venue: "Лофт-парк «Подземка»",
        price: "1 200 ₽",
        category: "concert",
        categoryLabel: "Концерт",
        poster: "img/rock-fest.jpg",
        description: "Вечер живой музыки с участием инди- и рок-коллективов Новосибирска. Специальная световая программа и фудкорт."
    },
    {
        id: 3,
        title: "Сибирский авангард XX века",
        date: "До 30 декабря, 11:00–19:00",
        venue: "Новосибирский художественный музей",
        price: "400 ₽",
        category: "exhibition",
        categoryLabel: "Выставка",
        poster: "img/avantgarde.jpg",
        description: "Экспозиция редких полотен и графики сибирских художников из фондов музея и частных коллекций."
    },
    {
        id: 4,
        title: "Ночь короткометражного кино",
        date: "20 декабря, 22:30",
        venue: "Кинотеатр «Победа»",
        price: "850 ₽",
        category: "cinema",
        categoryLabel: "Кино",
        poster: "img/short-films.jpg",
        description: "Показ лучших фестивальных короткометражек года на языке оригинала с русскими субтитрами и обсуждением после сеанса."
    },
    {
        id: 5,
        title: "Три сестры",
        date: "22 декабря, 18:30",
        venue: "Театр «Красный факел»",
        price: "от 1 500 ₽",
        category: "theatre",
        categoryLabel: "Спектакль",
        poster: "img/three-sisters.jpg",
        description: "Современное прочтение знаменитой пьесы А. П. Чехова о поиске смысла жизни, мечтах и неизбежности перемен."
    },
    {
        id: 6,
        title: "Симфонический оркестр: Саундтреки",
        date: "25 декабря, 19:00",
        venue: "ГКЗ им. А. М. Каца",
        price: "от 1 800 ₽",
        category: "concert",
        categoryLabel: "Концерт",
        poster: "img/soundtracks.jpg",
        description: "Музыка Ханса Циммера, Джона Уильямса и Людовико Эйнауди в исполнении большого симфонического оркестра."
    }
];
