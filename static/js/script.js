// Constant with the user data (ordered according to the INSERT)
const fat_user = [
    {
        email: 'arq.dschneir@gmail.com',
        user_name: 'Denise',
        password: 'arquidenise',
        user_type: 'user'
    },
    {
        email: 'davidbedoya@movistar.es',
        user_name: 'David',
        password: 'davidatletismo',
        user_type: 'user'
    },
    {
        email: 'jmoralesmw@gmail.com',
        user_name: 'Julian M',
        password: 'optijulian',
        user_type: 'user'
    },
    {
        email: 'joseeloy@gmail.com',
        user_name: 'Eloy',
        password: 'joseeloy31',
        user_type: 'administrator'
    },
    {
        email: 'matedo15@gmail.com',
        user_name: 'Marco',
        password: 'marcthletic',
        user_type: 'user'
    },
    {
        email: 'pilarduartegarcia@gmail.com',
        user_name: 'Pilar',
        password: 'pilarpilar',
        user_type: 'user'
    },
    {
        email: 'tonybroker@hotmail.com',
        user_name: 'Tony F',
        password: 'fujitony',
        user_type: 'user'
    }
];

const data = {
    "competition_groups": [
        {
            "group_name": "WC Tokio 2025",
            "start_date": "20250426 00:00:00",
            "end_date": "20250828 23:59:59",
            "next_event_date": "20250426 00:00:00",
            "competitions": [
                {
                    "event_name": "Xiamen",
                    "event_start_date": "20250426 00:00:00"
                },
                {
                    "event_name": "Shanghai/Keqiao",
                    "event_start_date": "20250503 00:00:00"
                },
                {
                    "event_name": "Doha",
                    "event_start_date": "20250516 00:00:00"
                },
                {
                    "event_name": "Rabat",
                    "event_start_date": "20250525 00:00:00"
                },
                {
                    "event_name": "Rome",
                    "event_start_date": "20250606 00:00:00"
                },
                {
                    "event_name": "Oslo",
                    "event_start_date": "20250612 00:00:00"
                },
                {
                    "event_name": "Stockholm",
                    "event_start_date": "20250615 00:00:00"
                },
                {
                    "event_name": "Paris",
                    "event_start_date": "20250620 00:00:00"
                },
                {
                    "event_name": "Eugene",
                    "event_start_date": "20250705 00:00:00"
                },
                {
                    "event_name": "Monaco",
                    "event_start_date": "20250711 00:00:00"
                },
                {
                    "event_name": "London",
                    "event_start_date": "20250719 00:00:00"
                },
                {
                    "event_name": "Silesia",
                    "event_start_date": "20250816 00:00:00"
                },
                {
                    "event_name": "Lausanne",
                    "event_start_date": "20250820 00:00:00"
                },
                {
                    "event_name": "Brussels",
                    "event_start_date": "20250822 00:00:00"
                },
                {
                    "event_name": "Final in Zurich",
                    "event_start_date": "20250827 00:00:00"
                }
            ]
        },
        {
            "group_name": "Grand Slam Track 2025",
            "start_date": "20250405 00:30:00",
            "end_date": "20250629 23:00:00",
            "next_event_date": "20250502 23:00:00",
            "competitions": [
                {
                    "event_name": "Kingston",
                    "event_start_date": "20250405 00:30:00"
                },
                {
                    "event_name": "Miami",
                    "event_start_date": "20250502 23:00:00"
                },
                {
                    "event_name": "Philadelphia",
                    "event_start_date": "20250530 23:00:00"
                },
                {
                    "event_name": "Los Angeles",
                    "event_start_date": "20250628 00:30:00"
                }
            ]
        },
        {
            "group_name": "Diamond League 2024",
            "start_date": "20240420 00:00:00",
            "end_date": "20240914 23:59:59",
            "next_event_date": "20240914 23:59:59",
            "competitions": [
                {
                    "event_name": "Xiamen",
                    "event_start_date": "20240420 00:00:00"
                },
                {
                    "event_name": "Shanghai/Suzhou",
                    "event_start_date": "20240427 00:00:00"
                },
                {
                    "event_name": "Doha",
                    "event_start_date": "20240510 00:00:00"
                },
                {
                    "event_name": "Rabat/Marrakech",
                    "event_start_date": "20240519 00:00:00"
                },
                {
                    "event_name": "Eugene",
                    "event_start_date": "20240525 00:00:00"
                },
                {
                    "event_name": "Oslo",
                    "event_start_date": "20240530 00:00:00"
                },
                {
                    "event_name": "Stockholm",
                    "event_start_date": "20240602 00:00:00"
                },
                {
                    "event_name": "Paris",
                    "event_start_date": "20240707 00:00:00"
                },
                {
                    "event_name": "Monaco",
                    "event_start_date": "20240712 00:00:00"
                },
                {
                    "event_name": "London",
                    "event_start_date": "20240720 00:00:00"
                },
                {
                    "event_name": "Lausanne",
                    "event_start_date": "20240822 00:00:00"
                },
                {
                    "event_name": "Silesia",
                    "event_start_date": "20240825 00:00:00"
                },
                {
                    "event_name": "Rome",
                    "event_start_date": "20240830 00:00:00"
                },
                {
                    "event_name": "Zurich",
                    "event_start_date": "20240913 00:00:00"
                }
            ]
        }
    ]
};

const athletes = [
    // Men’s 100m
    { price: 22, athlete: "Kishane THOMPSON", event: "Men’s 100m" },
    { price: 14, athlete: "Kenneth BEDNAREK", event: "Men’s 100m" },
    { price: 10, athlete: "Courtney LINDSEY", event: "Men’s 100m" },
    { price: 16, athlete: "Oblique SEVILLE", event: "Men’s 100m" },
    { price: 8, athlete: "T'Mars MCCALLUM", event: "Men’s 100m" },
    { price: 6, athlete: "Trayvon BROMELL", event: "Men’s 100m" },
    { price: 6, athlete: "Abdul-Rasheed SAMINU", event: "Men’s 100m" },
    { price: 6, athlete: "Ackeem BLAKE", event: "Men’s 100m" },
    { price: 14, athlete: "Noah LYLES", event: "Men’s 100m" },
    { price: 6, athlete: "Akani SIMBINE", event: "Men’s 100m" },
    { price: 4, athlete: "Zharnel HUGHES", event: "Men’s 100m" },
    { price: 4, athlete: "Kayinsola AJAYI", event: "Men’s 100m" },
    { price: 4, athlete: "Erik CARDOSO", event: "Men’s 100m" },
    { price: 4, athlete: "Bayanda WALAZA", event: "Men’s 100m" },
    { price: 4, athlete: "Jerome BLAKE", event: "Men’s 100m" },

    // Men’s 200m
    { price: 22, athlete: "Noah LYLES", event: "Men’s 200m" },
    { price: 16, athlete: "Kenneth BEDNAREK", event: "Men’s 200m" },
    { price: 10, athlete: "Bryan LEVELL", event: "Men’s 200m" },
    { price: 14, athlete: "Letsile TEBOGO", event: "Men’s 200m" },
    { price: 6, athlete: "Robert GREGORY", event: "Men’s 200m" },
    { price: 8, athlete: "Courtney LINDSEY", event: "Men’s 200m" },
    { price: 4, athlete: "Tapiwanashe MAKARAWU", event: "Men’s 200m" },
    { price: 4, athlete: "Alexander OGANDO", event: "Men’s 200m" },
    { price: 6, athlete: "Zharnel HUGHES", event: "Men’s 200m" },
    { price: 4, athlete: "Makanakaishe CHARAMBA", event: "Men’s 200m" },
    { price: 4, athlete: "Jerome BLAKE", event: "Men’s 200m" },
    { price: 4, athlete: "Jaleel CROAL", event: "Men’s 200m" },
    { price: 8, athlete: "Erriyon KNIGHTON", event: "Men’s 200m" },
    { price: 4, athlete: "Xavi MO-AJOK", event: "Men’s 200m" },
    { price: 4, athlete: "Sinesipho DAMBILE", event: "Men’s 200m" },

    // Men’s 800m
    { price: 18, athlete: "Emmanuel WANYONYI", event: "Men’s 800m" },
    { price: 10, athlete: "Josh HOEY", event: "Men’s 800m" },
    { price: 10, athlete: "Donavan BRAZIER", event: "Men’s 800m" },
    { price: 10, athlete: "Djamel SEDJATI", event: "Men’s 800m" },
    { price: 14, athlete: "Marco AROP", event: "Men’s 800m" },
    { price: 6, athlete: "Cooper LUTKENHAUS", event: "Men’s 800m" },
    { price: 8, athlete: "Max BURGIN", event: "Men’s 800m" },
    { price: 6, athlete: "Bryce HOPPEL", event: "Men’s 800m" },
    { price: 4, athlete: "Peter BOL", event: "Men’s 800m" },
    { price: 6, athlete: "Tshepiso MASALELA", event: "Men’s 800m" },
    { price: 4, athlete: "Gabriel TUAL", event: "Men’s 800m" },
    { price: 4, athlete: "Mohamed ATTAOUI", event: "Men’s 800m" },
    { price: 4, athlete: "Slimane MOULA", event: "Men’s 800m" },
    { price: 4, athlete: "Handal ROBAN", event: "Men’s 800m" },
    { price: 4, athlete: "Mark ENGLISH", event: "Men’s 800m" },

    // Men’s 1500m
    { price: 8, athlete: "Azeddine HABZ", event: "Men’s 1500m" },
    { price: 14, athlete: "Phanuel Kipkosgei KOECH", event: "Men’s 1500m" },
    { price: 20, athlete: "Niels LAROS", event: "Men’s 1500m" },
    { price: 6, athlete: "Stefan NILLESSEN", event: "Men’s 1500m" },
    { price: 12, athlete: "Josh KERR", event: "Men’s 1500m" },
    { price: 8, athlete: "Isaac NADER", event: "Men’s 1500m" },
    { price: 18, athlete: "Jakob INGEBRIGTSEN", event: "Men’s 1500m" },
    { price: 6, athlete: "Timothy CHERUIYOT", event: "Men’s 1500m" },
    { price: 4, athlete: "Cameron MYERS", event: "Men’s 1500m" },
    { price: 4, athlete: "Reynold CHERUIYOT", event: "Men’s 1500m" },
    { price: 4, athlete: "Jonah KOECH", event: "Men’s 1500m" },
    { price: 4, athlete: "Ethan STRAND", event: "Men’s 1500m" },
    { price: 4, athlete: "Narve Gilje NORDÅS", event: "Men’s 1500m" },
    { price: 4, athlete: "Håkon MOE BERG", event: "Men’s 1500m" },
    { price: 6, athlete: "Cole HOCKER", event: "Men’s 1500m" },

    // Men’s 5000m
    { price: 20, athlete: "Jakob INGEBRIGTSEN", event: "Men’s 5000m" },
    { price: 16, athlete: "Grant FISHER", event: "Men’s 5000m" },
    { price: 10, athlete: "Andreas ALMGREN", event: "Men’s 5000m" },
    { price: 12, athlete: "Nico YOUNG", event: "Men’s 5000m" },
    { price: 8, athlete: "Biniam MEHARY", event: "Men’s 5000m" },
    { price: 6, athlete: "Kuma GIRMA", event: "Men’s 5000m" },
    { price: 6, athlete: "George MILLS", event: "Men’s 5000m" },
    { price: 4, athlete: "Hagos GEBRHIWET", event: "Men’s 5000m" },
    { price: 4, athlete: "Thierry NDIKUMWENAYO", event: "Men’s 5000m" },
    { price: 6, athlete: "Yomif KEJELCHA", event: "Men’s 5000m" },
    { price: 4, athlete: "Birhanu BALEW", event: "Men’s 5000m" },
    { price: 4, athlete: "Dominic Lokinyomo LOBALU", event: "Men’s 5000m" },
    { price: 4, athlete: "Jacob KROP", event: "Men’s 5000m" },
    { price: 6, athlete: "Jimmy GRESSIER", event: "Men’s 5000m" },
    { price: 4, athlete: "Mohamed ABDILAAHI", event: "Men’s 5000m" },

    // Men’s 110m Hurdles
    { price: 22, athlete: "Cordell TINCH", event: "Men’s 110m Hurdles" },
    { price: 12, athlete: "Rachid MURATAKE", event: "Men’s 110m Hurdles" },
    { price: 8, athlete: "Just KWAOU-MATHEY", event: "Men’s 110m Hurdles" },
    { price: 10, athlete: "Trey CUNNINGHAM", event: "Men’s 110m Hurdles" },
    { price: 12, athlete: "Ja'Kobe THARP", event: "Men’s 110m Hurdles" },
    { price: 4, athlete: "Dylan BEARD", event: "Men’s 110m Hurdles" },
    { price: 4, athlete: "Sasha ZHOYA", event: "Men’s 110m Hurdles" },
    { price: 4, athlete: "Jason JOSEPH", event: "Men’s 110m Hurdles" },
    { price: 4, athlete: "Orlando BENNETT", event: "Men’s 110m Hurdles" },
    { price: 14, athlete: "Grant HOLLOWAY", event: "Men’s 110m Hurdles" },
    { price: 6, athlete: "Enrique LLOPIS", event: "Men’s 110m Hurdles" },
    { price: 4, athlete: "Demario PRINCE", event: "Men’s 110m Hurdles" },
    { price: 4, athlete: "Enzo DIESSL", event: "Men’s 110m Hurdles" },
    { price: 4, athlete: "Lorenzo Ndele SIMONELLI", event: "Men’s 110m Hurdles" },
    { price: 4, athlete: "Wilhem BELOCIAN", event: "Men’s 110m Hurdles" },

    // Men’s 400m Hurdles
    { price: 18, athlete: "Karsten WARHOLM", event: "Men’s 400m Hurdles" },
    { price: 18, athlete: "Rai BENJAMIN", event: "Men’s 400m Hurdles" },
    { price: 12, athlete: "Alison DOS SANTOS", event: "Men’s 400m Hurdles" },
    { price: 10, athlete: "Abderrahman SAMBA", event: "Men’s 400m Hurdles" },
    { price: 6, athlete: "Ezekiel NATHANIEL", event: "Men’s 400m Hurdles" },
    { price: 6, athlete: "Caleb DEAN", event: "Men’s 400m Hurdles" },
    { price: 4, athlete: "Chris ROBINSON", event: "Men’s 400m Hurdles" },
    { price: 4, athlete: "CJ ALLEN", event: "Men’s 400m Hurdles" },
    { price: 4, athlete: "Owe FISCHER-BREIHOLZ", event: "Men’s 400m Hurdles" },
    { price: 4, athlete: "Roshawn CLARKE", event: "Men’s 400m Hurdles" },
    { price: 4, athlete: "Ismail Doudai ABAKAR", event: "Men’s 400m Hurdles" },
    { price: 4, athlete: "Matheus LIMA", event: "Men’s 400m Hurdles" },
    { price: 4, athlete: "Emil AGYEKUM", event: "Men’s 400m Hurdles" },
    { price: 4, athlete: "Matic Ian GUČEK", event: "Men’s 400m Hurdles" },
    { price: 4, athlete: "Malik JAMES-KING", event: "Men’s 400m Hurdles" },

    // Men’s Pole Vault
    { price: 28, athlete: "Armand DUPLANTIS", event: "Men’s Pole Vault" },
    { price: 18, athlete: "Emmanouil KARALIS", event: "Men’s Pole Vault" },
    { price: 8, athlete: "Kurtis MARSCHALL", event: "Men’s Pole Vault" },
    { price: 8, athlete: "Menno VLOON", event: "Men’s Pole Vault" },
    { price: 4, athlete: "Ersu ŞAŞMA", event: "Men’s Pole Vault" },
    { price: 4, athlete: "Austin MILLER", event: "Men’s Pole Vault" },
    { price: 6, athlete: "Renaud LAVILLENIE", event: "Men’s Pole Vault" },
    { price: 6, athlete: "Thibaut COLLET", event: "Men’s Pole Vault" },
    { price: 8, athlete: "Sam KENDRICKS", event: "Men’s Pole Vault" },
    { price: 4, athlete: "Sondre Mogens GUTTORMSEN", event: "Men’s Pole Vault" },
    { price: 4, athlete: "Bokai HUANG", event: "Men’s Pole Vault" },
    { price: 4, athlete: "Chenyang LI", event: "Men’s Pole Vault" },
    { price: 4, athlete: "Matt LUDWIG", event: "Men’s Pole Vault" },
    { price: 4, athlete: "Ethan CORMONT", event: "Men’s Pole Vault" },
    { price: 4, athlete: "Valters KREIŠS", event: "Men’s Pole Vault" },

    // Men’s Triple Jump
    { price: 18, athlete: "Andy DÍAZ HERNÁNDEZ", event: "Men’s Triple Jump" },
    { price: 8, athlete: "Ruiting WU", event: "Men’s Triple Jump" },
    { price: 8, athlete: "Melvin RAFFIN", event: "Men’s Triple Jump" },
    { price: 10, athlete: "Jordan SCOTT", event: "Men’s Triple Jump" },
    { price: 14, athlete: "Pedro PICHARDO", event: "Men’s Triple Jump" },
    { price: 6, athlete: "Max HEß", event: "Men’s Triple Jump" },
    { price: 8, athlete: "Yasser Mohammed TRIKI", event: "Men’s Triple Jump" },
    { price: 4, athlete: "Yaming ZHU", event: "Men’s Triple Jump" },
    { price: 4, athlete: "Praveen CHITHRAVEL", event: "Men’s Triple Jump" },
    { price: 4, athlete: "Andrea DALLAVALLE", event: "Men’s Triple Jump" },
    { price: 4, athlete: "Russell ROBINSON", event: "Men’s Triple Jump" },
    { price: 4, athlete: "Kaiwan CULMER", event: "Men’s Triple Jump" },
    { price: 4, athlete: "Hugues Fabrice ZANGO", event: "Men’s Triple Jump" },
    { price: 4, athlete: "Abdulla Aboobacker NARANGOLINTEVIDA", event: "Men’s Triple Jump" },
    { price: 16, athlete: "Jordan A. DÍAZ FORTUN", event: "Men’s Triple Jump" },

    // Men’s Javelin Throw
    { price: 20, athlete: "Julian WEBER", event: "Men’s Javelin Throw" },
    { price: 18, athlete: "Luiz Mauricio DA SILVA", event: "Men’s Javelin Throw" },
    { price: 10, athlete: "Neeraj CHOPRA", event: "Men’s Javelin Throw" },
    { price: 10, athlete: "Curtis THOMPSON", event: "Men’s Javelin Throw" },
    { price: 6, athlete: "Yuta SAKIYAMA", event: "Men’s Javelin Throw" },
    { price: 6, athlete: "Rumesh Tharanga PATHIRAGE", event: "Men’s Javelin Throw" },
    { price: 10, athlete: "Arshad NADEEM", event: "Men’s Javelin Throw" },
    { price: 6, athlete: "Keshorn WALCOTT", event: "Men’s Javelin Throw" },
    { price: 4, athlete: "Cyprian MRZYGŁÓD", event: "Men’s Javelin Throw" },
    { price: 4, athlete: "Sumedha RANASINGHE", event: "Men’s Javelin Throw" },
    { price: 4, athlete: "Anderson PETERS", event: "Men’s Javelin Throw" },
    { price: 4, athlete: "Sachin YADAV", event: "Men’s Javelin Throw" },
    { price: 4, athlete: "Roderick Genki DEAN", event: "Men’s Javelin Throw" },
    { price: 4, athlete: "Julius YEGO", event: "Men’s Javelin Throw" },
    { price: 4, athlete: "Marcin KRUKOWSKI", event: "Men’s Javelin Throw" },

    // Women’s 100m
    { price: 18, athlete: "Melissa JEFFERSON-WOODEN", event: "Women’s 100m" },
    { price: 16, athlete: "Julien ALFRED", event: "Women’s 100m" },
    { price: 12, athlete: "Tina CLAYTON", event: "Women’s 100m" },
    { price: 10, athlete: "Kayla WHITE", event: "Women’s 100m" },
    { price: 6, athlete: "Jacious SEARS", event: "Women’s 100m" },
    { price: 6, athlete: "Twanisha TERRY", event: "Women’s 100m" },
    { price: 8, athlete: "Marie-Josée TA LOU-SMITH", event: "Women’s 100m" },
    { price: 4, athlete: "Anthaya CHARLTON", event: "Women’s 100m" },
    { price: 10, athlete: "Shericka JACKSON", event: "Women’s 100m" },
    { price: 4, athlete: "Shelly-Ann FRASER-PRYCE", event: "Women’s 100m" },
    { price: 4, athlete: "Thelma DAVIES", event: "Women’s 100m" },
    { price: 4, athlete: "Leah BERTRAND", event: "Women’s 100m" },
    { price: 4, athlete: "Dina ASHER-SMITH", event: "Women’s 100m" },
    { price: 4, athlete: "Audrey LEDUC", event: "Women’s 100m" },
    { price: 4, athlete: "Zoe HOBBS", event: "Women’s 100m" },

    // Women’s 400m
    { price: 16, athlete: "Salwa Eid NASER", event: "Women’s 400m" },
    { price: 16, athlete: "Marileidy PAULINO", event: "Women’s 400m" },
    { price: 16, athlete: "Sydney MCLAUGHLIN-LEVRONE", event: "Women’s 400m" },
    { price: 10, athlete: "Aaliyah BUTLER", event: "Women’s 400m" },
    { price: 6, athlete: "Isabella WHITTAKER", event: "Women’s 400m" },
    { price: 6, athlete: "Henriette JÆGER", event: "Women’s 400m" },
    { price: 6, athlete: "Nickisha PRYCE", event: "Women’s 400m" },
    { price: 4, athlete: "Dejanea OAKLEY", event: "Women’s 400m" },
    { price: 4, athlete: "Natalia BUKOWIECKA", event: "Women’s 400m" },
    { price: 4, athlete: "Martina WEIL", event: "Women’s 400m" },
    { price: 4, athlete: "Amber ANNING", event: "Women’s 400m" },
    { price: 4, athlete: "Evelis AGUILAR", event: "Women’s 400m" },
    { price: 4, athlete: "Lynna IRBY-JACKSON", event: "Women’s 400m" },
    { price: 4, athlete: "Stacey Ann WILLIAMS", event: "Women’s 400m" },
    { price: 4, athlete: "Lieke KLAVER", event: "Women’s 400m" },

    // Women’s 800m
    { price: 20, athlete: "Keely HODGKINSON", event: "Women’s 800m" },
    { price: 14, athlete: "Audrey WERRO", event: "Women’s 800m" },
    { price: 14, athlete: "Georgia HUNTER BELL", event: "Women’s 800m" },
    { price: 8, athlete: "Lilian ODIRA", event: "Women’s 800m" },
    { price: 14, athlete: "Tsige DUGUMA", event: "Women’s 800m" },
    { price: 6, athlete: "Oratile NOWE", event: "Women’s 800m" },
    { price: 6, athlete: "Anaïs BOURGOIN", event: "Women’s 800m" },
    { price: 6, athlete: "Nigist GETACHEW", event: "Women’s 800m" },
    { price: 4, athlete: "Prudence SEKGODISO", event: "Women’s 800m" },
    { price: 4, athlete: "Shafiqua MALONEY", event: "Women’s 800m" },
    { price: 4, athlete: "Halimah NAKAAYI", event: "Women’s 800m" },
    { price: 4, athlete: "Claudia HOLLINGSWORTH", event: "Women’s 800m" },
    { price: 4, athlete: "Abbey CALDWELL", event: "Women’s 800m" },
    { price: 6, athlete: "Mary MORAA", event: "Women’s 800m" },
    { price: 4, athlete: "Sarah BILLINGS", event: "Women’s 800m" },

    // Women’s 1500m
    { price: 20, athlete: "Faith KIPYEGON", event: "Women’s 1500m" },
    { price: 14, athlete: "Diribe WELTEJI", event: "Women’s 1500m" },
    { price: 14, athlete: "Jessica HULL", event: "Women’s 1500m" },
    { price: 10, athlete: "Nikki HILTZ", event: "Women’s 1500m" },
    { price: 6, athlete: "Freweyni HAILU", event: "Women’s 1500m" },
    { price: 6, athlete: "Linden HALL", event: "Women’s 1500m" },
    { price: 6, athlete: "Birke HAYLOM", event: "Women’s 1500m" },
    { price: 6, athlete: "Sinclaire JOHNSON", event: "Women’s 1500m" },
    { price: 10, athlete: "Nelly CHEPCHIRCHIR", event: "Women’s 1500m" },
    { price: 4, athlete: "Sarah HEALY", event: "Women’s 1500m" },
    { price: 4, athlete: "Laura MUIR", event: "Women’s 1500m" },
    { price: 4, athlete: "Saron BERHE", event: "Women’s 1500m" },
    { price: 4, athlete: "Heather MACLEAN", event: "Women’s 1500m" },
    { price: 4, athlete: "Emily MACKAY", event: "Women’s 1500m" },
    { price: 4, athlete: "Susan Lokayo EJORE", event: "Women’s 1500m" },

    // Women’s 100m Hurdles
    { price: 14, athlete: "Masai RUSSELL", event: "Women’s 100m Hurdles" },
    { price: 12, athlete: "Grace STARK", event: "Women’s 100m Hurdles" },
    { price: 14, athlete: "Tobi AMUSAN", event: "Women’s 100m Hurdles" },
    { price: 12, athlete: "Nadine VISSER", event: "Women’s 100m Hurdles" },
    { price: 14, athlete: "Ackera NUGENT", event: "Women’s 100m Hurdles" },
    { price: 4, athlete: "Danielle WILLIAMS", event: "Women’s 100m Hurdles" },
    { price: 4, athlete: "Alaysha JOHNSON", event: "Women’s 100m Hurdles" },
    { price: 4, athlete: "Megan TAPPER", event: "Women’s 100m Hurdles" },
    { price: 4, athlete: "Kendra HARRISON", event: "Women’s 100m Hurdles" },
    { price: 4, athlete: "Ditaji KAMBUNDJI", event: "Women’s 100m Hurdles" },
    { price: 4, athlete: "Devynne CHARLTON", event: "Women’s 100m Hurdles" },
    { price: 4, athlete: "Kerrica HILL", event: "Women’s 100m Hurdles" },
    { price: 4, athlete: "Pia SKRZYSZOWSKA", event: "Women’s 100m Hurdles" },
    { price: 4, athlete: "Marione FOURIE", event: "Women’s 100m Hurdles" },
    { price: 4, athlete: "Viktória FORSTER", event: "Women’s 100m Hurdles" },

    // Women’s 400m Hurdles
    { price: 22, athlete: "Femke BOL", event: "Women’s 400m Hurdles" },
    { price: 14, athlete: "Savannah SUTHERLAND", event: "Women’s 400m Hurdles" },
    { price: 10, athlete: "Dalilah MUHAMMAD", event: "Women’s 400m Hurdles" },
    { price: 14, athlete: "Anna COCKRELL", event: "Women’s 400m Hurdles" },
    { price: 6, athlete: "Jasmine JONES", event: "Women’s 400m Hurdles" },
    { price: 6, athlete: "Emma ZAPLETALOVÁ", event: "Women’s 400m Hurdles" },
    { price: 4, athlete: "Andrenette KNIGHT", event: "Women’s 400m Hurdles" },
    { price: 4, athlete: "Akala GARRETT", event: "Women’s 400m Hurdles" },
    { price: 4, athlete: "Rushell CLAYTON", event: "Women’s 400m Hurdles" },
    { price: 4, athlete: "Gianna WOODRUFF", event: "Women’s 400m Hurdles" },
    { price: 4, athlete: "Emily NEWNHAM", event: "Women’s 400m Hurdles" },
    { price: 4, athlete: "Naomi VAN DEN BROECK", event: "Women’s 400m Hurdles" },
    { price: 4, athlete: "Ayomide FOLORUNSO", event: "Women’s 400m Hurdles" },
    { price: 4, athlete: "Zenéy VAN DER WALT", event: "Women’s 400m Hurdles" },
    { price: 4, athlete: "Sarah CARLI", event: "Women’s 400m Hurdles" },

    // Women’s High Jump
    { price: 18, athlete: "Nicola OLYSLAGERS", event: "Women’s High Jump" },
    { price: 16, athlete: "Yaroslava MAHUCHIKH", event: "Women’s High Jump" },
    { price: 10, athlete: "Yuliia LEVCHENKO", event: "Women’s High Jump" },
    { price: 10, athlete: "Morgan LAKE", event: "Women’s High Jump" },
    { price: 6, athlete: "Christina HONSEL", event: "Women’s High Jump" },
    { price: 10, athlete: "Eleanor PATTERSON", event: "Women’s High Jump" },
    { price: 4, athlete: "Imke ONNEN", event: "Women’s High Jump" },
    { price: 4, athlete: "Maria ŻODIK", event: "Women’s High Jump" },
    { price: 6, athlete: "Vashti CUNNINGHAM", event: "Women’s High Jump" },
    { price: 4, athlete: "Merel MAES", event: "Women’s High Jump" },
    { price: 4, athlete: "Angelina TOPIĆ", event: "Women’s High Jump" },
    { price: 4, athlete: "Elena KULICHENKO", event: "Women’s High Jump" },
    { price: 4, athlete: "Michaela HRUBÁ", event: "Women’s High Jump" },
    { price: 4, athlete: "Engla NILSSON", event: "Women’s High Jump" },
    { price: 4, athlete: "Sanaa BARNES", event: "Women’s High Jump" },

    // Women’s Discus Throw
    { price: 20, athlete: "Valarie ALLMAN", event: "Women’s Discus Throw" },
    { price: 14, athlete: "Laulauga TAUSAGA", event: "Women’s Discus Throw" },
    { price: 10, athlete: "Veronica FRALEY", event: "Women’s Discus Throw" },
    { price: 10, athlete: "Gabi JACOBS", event: "Women’s Discus Throw" },
    { price: 6, athlete: "Shanice CRAFT", event: "Women’s Discus Throw" },
    { price: 6, athlete: "Kristin PUDENZ", event: "Women’s Discus Throw" },
    { price: 10, athlete: "Jorinde VAN KLINKEN", event: "Women’s Discus Throw" },
    { price: 6, athlete: "Sandra ELKASEVIĆ", event: "Women’s Discus Throw" },
    { price: 4, athlete: "Silinda MORÁLES", event: "Women’s Discus Throw" },
    { price: 4, athlete: "Vanessa KAMGA", event: "Women’s Discus Throw" },
    { price: 4, athlete: "Marike STEINACKER", event: "Women’s Discus Throw" },
    { price: 4, athlete: "Alida VAN DAALEN", event: "Women’s Discus Throw" },
    { price: 4, athlete: "Liliana CÁ", event: "Women’s Discus Throw" },
    { price: 4, athlete: "Samantha HALL", event: "Women’s Discus Throw" },
    { price: 4, athlete: "Obiageri Pamela AMAECHI", event: "Women’s Discus Throw" },

    // Women’s Triple Jump
    { price: 18, athlete: "Yulimar Rojas", event: "Women’s Triple Jump" },
    { price: 18, athlete: "Leyanis PÉREZ HERNÁNDEZ", event: "Women’s Triple Jump" },
    { price: 12, athlete: "Liadagmis POVEA", event: "Women’s Triple Jump" },
    { price: 12, athlete: "Jasmine MOORE", event: "Women’s Triple Jump" },
    { price: 6, athlete: "Shanieka RICKETTS", event: "Women’s Triple Jump" },
    { price: 8, athlete: "Thea LAFOND", event: "Women’s Triple Jump" },
    { price: 4, athlete: "Caroline JOYEUX", event: "Women’s Triple Jump" },
    { price: 4, athlete: "Ackelia SMITH", event: "Women’s Triple Jump" },
    { price: 4, athlete: "Neja FILIPIČ", event: "Women’s Triple Jump" },
    { price: 4, athlete: "Gabriela PETROVA", event: "Women’s Triple Jump" },
    { price: 4, athlete: "Saly SARR", event: "Women’s Triple Jump" },
    { price: 4, athlete: "Sharifa DAVRONOVA", event: "Women’s Triple Jump" },
    { price: 4, athlete: "Gabriele SANTOS", event: "Women’s Triple Jump" },
    { price: 4, athlete: "Diana Ana Maria ION", event: "Women’s Triple Jump" },
    { price: 4, athlete: "Erika Giorgia Anoeta SARACENI", event: "Women’s Triple Jump" },

    // Women’s Javelin Throw
    { price: 14, athlete: "Victoria HUDSON", event: "Women’s Javelin Throw" },
    { price: 16, athlete: "Adriana VILAGOŠ", event: "Women’s Javelin Throw" },
    { price: 10, athlete: "Sigrid BORGE", event: "Women’s Javelin Throw" },
    { price: 14, athlete: "Elina TZENGKO", event: "Women’s Javelin Throw" },
    { price: 12, athlete: "Haruka KITAGUCHI", event: "Women’s Javelin Throw" },
    { price: 4, athlete: "Qianqian DAI", event: "Women’s Javelin Throw" },
    { price: 4, athlete: "Manuela ROTUNDO", event: "Women’s Javelin Throw" },
    { price: 4, athlete: "Lianna DAVIDSON", event: "Women’s Javelin Throw" },
    { price: 4, athlete: "Lingdan SU", event: "Women’s Javelin Throw" },
    { price: 4, athlete: "Jo-Ane DU PLESSIS", event: "Women’s Javelin Throw" },
    { price: 4, athlete: "Annu RANI", event: "Women’s Javelin Throw" },
    { price: 4, athlete: "Tori MOORBY", event: "Women’s Javelin Throw" },
    { price: 4, athlete: "Liveta JASIŪNAITĖ", event: "Women’s Javelin Throw" },
    { price: 4, athlete: "Juleisy ANGULO", event: "Women’s Javelin Throw" },
    { price: 4, athlete: "Jucilene Sales DE LIMA", event: "Women’s Javelin Throw" },

    // Men's Long Jump
    { price: 18, athlete: "Miltiadis TENTOGLOU", event: "Men's Long Jump" },
    { price: 16, athlete: "Mattia FURLANI", event: "Men's Long Jump" },
    { price: 6, athlete: "Tajay GAYLE", event: "Men's Long Jump" },
    { price: 10, athlete: "Simon EHAMMER", event: "Men's Long Jump" },
    { price: 10, athlete: "Liam ADCOCK", event: "Men's Long Jump" },
    { price: 6, athlete: "Jorge A. HODELÍN", event: "Men's Long Jump" },
    { price: 6, athlete: "Carey MCLEOD", event: "Men's Long Jump" },
    { price: 4, athlete: "Tom CAMPAGNE", event: "Men's Long Jump" },
    { price: 4, athlete: "Thobias MONTLER", event: "Men's Long Jump" },
    { price: 4, athlete: "Erwan KONATE", event: "Men's Long Jump" },
    { price: 4, athlete: "Anvar ANVAROV", event: "Men's Long Jump" },
    { price: 4, athlete: "Mingkun ZHANG", event: "Men's Long Jump" },
    { price: 4, athlete: "Heng SHU", event: "Men's Long Jump" },
    { price: 4, athlete: "Emanuel ARCHIBALD", event: "Men's Long Jump" },
    { price: 4, athlete: "Yuhao SHI", event: "Men's Long Jump" },

    // Women's 5000m
    { price: 18, athlete: "Beatrice CHEBET", event: "Women's 5000m" },
    { price: 14, athlete: "Agnes Jebet NGETICH", event: "Women's 5000m" },
    { price: 14, athlete: "Gudaf TSEGAY", event: "Women's 5000m" },
    { price: 10, athlete: "Freweyni HAILU", event: "Women's 5000m" },
    { price: 8, athlete: "Nadia BATTOCLETTI", event: "Women's 5000m" },
    { price: 6, athlete: "Birke HAYLOM", event: "Women's 5000m" },
    { price: 6, athlete: "Josette ANDREWS", event: "Women's 5000m" },
    { price: 4, athlete: "Medina EISA", event: "Women's 5000m" },
    { price: 4, athlete: "Margaret AKIDOR", event: "Women's 5000m" },
    { price: 4, athlete: "Fantaye BELAYNEH", event: "Women's 5000m" },
    { price: 4, athlete: "Rose DAVIES", event: "Women's 5000m" },
    { price: 4, athlete: "Georgia GRIFFITH", event: "Women's 5000m" },
    { price: 4, athlete: "Marta GARCÍA", event: "Women's 5000m" },
    { price: 4, athlete: "Maureen KOSTER", event: "Women's 5000m" },
    { price: 4, athlete: "Nozomi TANAKA", event: "Women's 5000m" },

    // Women's Heptathlon
    { price: 16, athlete: "Nafissatou THIAM", event: "Women's Heptathlon" },
    { price: 12, athlete: "Katarina JOHNSON-THOMPSON", event: "Women's Heptathlon" },
    { price: 18, athlete: "Anna HALL", event: "Women's Heptathlon" },
    { price: 10, athlete: "Sofie DOKTER", event: "Women's Heptathlon" },
    { price: 6, athlete: "Saga VANNINEN", event: "Women's Heptathlon" },
    { price: 6, athlete: "Taliyah BROOKS", event: "Women's Heptathlon" },
    { price: 4, athlete: "Kate O'CONNOR", event: "Women's Heptathlon" },
    { price: 4, athlete: "Martha ARAUJO", event: "Women's Heptathlon" },
    { price: 4, athlete: "Michelle ATHERLEY", event: "Women's Heptathlon" },
    { price: 6, athlete: "Annik KÄLIN", event: "Women's Heptathlon" },
    { price: 4, athlete: "Abigail PAWLETT", event: "Women's Heptathlon" },
    { price: 4, athlete: "Sandrina SPRENGEL", event: "Women's Heptathlon" },
    { price: 4, athlete: "María VICENTE", event: "Women's Heptathlon" },
    { price: 4, athlete: "Beatričė JUŠKEVIČIŪTĖ", event: "Women's Heptathlon" },
    { price: 4, athlete: "Adrianna SUŁEK-SCHUBERT", event: "Women's Heptathlon" },

    // 4x400 Women's Relay
    { price: 20, athlete: "United States", event: "4x400 Women's Relay" },
    { price: 8, athlete: "Spain", event: "4x400 Women's Relay" },
    { price: 14, athlete: "Netherlands", event: "4x400 Women's Relay" },
    { price: 14, athlete: "Great Britain & NI", event: "4x400 Women's Relay" },
    { price: 6, athlete: "Belgium", event: "4x400 Women's Relay" },
    { price: 10, athlete: "Poland", event: "4x400 Women's Relay" },
    { price: 4, athlete: "Ireland", event: "4x400 Women's Relay" },
    { price: 4, athlete: "South Africa", event: "4x400 Women's Relay" },
    { price: 4, athlete: "Norway", event: "4x400 Women's Relay" },
    { price: 4, athlete: "France", event: "4x400 Women's Relay" },
    { price: 4, athlete: "Italy", event: "4x400 Women's Relay" },
    { price: 4, athlete: "Germany", event: "4x400 Women's Relay" },
    { price: 4, athlete: "Canada", event: "4x400 Women's Relay" },
    { price: 4, athlete: "Australia", event: "4x400 Women's Relay" },
    { price: 4, athlete: "Jamaica", event: "4x400 Women's Relay" },
];
    
document.addEventListener('DOMContentLoaded', function() {
    const userData = getLoginCookie();
    if (userData) {
        document.getElementById("userButtonText").textContent = userData.user_name;
        document.getElementById("userButton").style.display = "flex";
        document.getElementById("loginBlock").style.display = "none";
    } else {
        document.getElementById("userButton").style.display = "none";
        document.getElementById("loginBlock").style.display = "flex";
    }

    if (typeof data !== 'undefined' && data.competition_groups && data.competition_groups.length > 0) {
        document.querySelector('.header__competition').textContent = data.competition_groups[0].group_name;
    }
        
    document.querySelectorAll('.header__login-tick').forEach(function(tick) {
        tick.addEventListener('click', function(e) {
            validatePassword(e);
        });
    });

    document.querySelectorAll('.header__login-input').forEach(function(input) {
        input.addEventListener('keydown', function(e) {
            if (e.key === "Enter") {
                e.preventDefault();
                validatePassword(e);
            }
        });
    });

    document.querySelectorAll('.header__login-cross').forEach(function(cross) {
        cross.addEventListener('click', function(e) {
            e.stopPropagation();
            let passwordBox = this.closest('.header__login-password-box');
            let inputField = passwordBox.querySelector('.header__login-input');
            inputField.value = '';
        });
    });

    var tabsLinks = document.querySelectorAll('.tabs__link');
    tabsLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            tabsLinks.forEach(function(item) {
                item.classList.remove('tabs__link--active');
            });
            
            this.classList.add('tabs__link--active');

            var tabName = this.getAttribute('data-tab')
            if (tabFunctions[tabName]) {
                tabFunctions[tabName]();
            }
        });
    });

    loadMyTeamTab();
});

function getLoginCookie() {
    const name = "fat_user=";
    const decodedCookie = decodeURIComponent(document.cookie);
    const cookies = decodedCookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
        let c = cookies[i].trim();
        if (c.indexOf(name) === 0) {
            try {
                return JSON.parse(c.substring(name.length, c.length));
            } catch (e) {
                return null;
            }
        }
    }
    return null;
}

document.addEventListener('click', function(e) {
    const loginDropdown = document.getElementById("loginDropdown");
    const userDropdown = document.getElementById("userDropdown");
    const loginBlock = document.getElementById("loginBlock");
    const userButton = document.getElementById("userButton");

    if (loginDropdown.style.display === "block" &&
        !loginDropdown.contains(e.target) &&
        !loginBlock.contains(e.target)) {
        
        loginDropdown.style.display = "none";
        loginBlock.classList.remove("dropdown-open");
        
        closeAllPasswordBoxes();
        
        document.querySelectorAll('.header__login-input').forEach(function(input) {
            input.value = '';
        });
    }
    
    if (userDropdown.style.display === "block" &&
        !userDropdown.contains(e.target) &&
        !userButton.contains(e.target)) {
        
        userDropdown.style.display = "none";
    }    
});

function logoutUser() {
    document.cookie = "fat_user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

    document.getElementById("userDropdown").style.display = "none";
    document.getElementById("userButton").style.display = "none";
    document.getElementById("loginBlock").style.display = "flex";
}

function toggleLoginDropdown() {
    const dropdown = document.getElementById("loginDropdown");
    const loginBlock = document.getElementById("loginBlock");

    // Cerrar si ya está abierto
    if (dropdown.style.display === "block") {
        dropdown.style.display = "none";
        loginBlock.classList.remove("dropdown-open");
        document.querySelector('.header').appendChild(dropdown);
        return;
    }

    loginBlock.classList.add("dropdown-open");
    dropdown.style.display = "block";
    closeAllPasswordBoxes();

    // Calculamos posición
    const rect = loginBlock.getBoundingClientRect();
    const dropdownWidth = dropdown.offsetWidth;
    const viewportWidth = window.innerWidth;

    let left = rect.left + window.scrollX;

    // Ajuste para que no se salga a la derecha
    if (left + dropdownWidth > viewportWidth - 8) { // 8px de margen
        left = viewportWidth - dropdownWidth - 8;
    }

    dropdown.style.position = "absolute";
    const offset = 12; // margen extra debajo de la cabecera
    dropdown.style.top = `${rect.bottom + window.scrollY + offset}px`;
    dropdown.style.left = `${left}px`;

    // Lo movemos al body para que no se recorte
    document.body.appendChild(dropdown);
}


// Close all password boxes instantly (without transition)
function closeAllPasswordBoxes() {
    var boxes = document.querySelectorAll(".header__login-password-box.active");
    boxes.forEach(function(box) {
        // Simplemente quitamos la clase "active" para que se animate el cierre
        box.classList.remove("active");
    });
}

// Toggle the password box for a specific user.
function togglePasswordBox(userElement) {
    var passwordContainer = userElement.nextElementSibling;
    if (passwordContainer && passwordContainer.classList.contains("header__login-password-container")) {
        var passwordBox = passwordContainer.querySelector(".header__login-password-box");
        
        if (passwordBox.classList.contains("active")) {
            passwordBox.classList.remove("active");
        } else {
            closeAllPasswordBoxes();
            passwordBox.classList.add("active");
        }
    }
}

// Function to validate the user's password
function validatePassword(e) {
    // Get the password container associated with the clicked button (tick or Enter)
    let passwordBox = e.target.closest('.header__login-password-box');
    let inputField = passwordBox.querySelector('.header__login-input');
    let enteredPassword = inputField.value.trim();

    // It is assumed that the HTML list follows the structure in which the user li 
    // is immediately before the li containing the password input.
    let passwordContainerLI = passwordBox.parentElement;
    let userLI = passwordContainerLI.previousElementSibling;
    let userNameSpan = userLI.querySelector('.header__login-username');
    let userName = userNameSpan.textContent.trim();

    // Search for the corresponding record in the fat_user constant
    let userRecord = fat_user.find(function(user) {
        return user.user_name === userName;
    });

    // Validation: if the user is found and the password matches,
    // hide the login block and show the logged in user button;
    // otherwise, trigger a "shake" effect.
    if (userRecord && enteredPassword === userRecord.password) {
        // Clear all password input fields
        document.querySelectorAll('.header__login-input').forEach(function(input) {
            input.value = '';
        });

        // Hide the login dropdown and block
        document.getElementById("loginDropdown").style.display = "none";
        document.getElementById("loginBlock").style.display = "none";

        var loginBlock = document.getElementById("loginBlock");
        loginBlock.classList.remove("dropdown-open");

        // Set the username text in the user button
        document.getElementById("userButtonText").textContent = userName;
        // Show the logged in user button
        document.getElementById("userButton").style.display = "flex";
    
        // 💾 Set the login cookie
        setLoginCookie(userRecord);

        // 📥 Load fat_last_team if exists
        populateMyTeam();
        loadTeamFromCookie("fat_last_team", false);
        updateTotal(myTeamFieldset);
        updateTotal(benchFieldset);    

    } else {
        triggerShake(passwordBox);
    }
}

// Function to toggle the user dropdown on user button click
document.getElementById("userButton").addEventListener("click", function(e) {
    // Toggle the display of the user dropdown
    let dropdown = document.getElementById("userDropdown");
    if (dropdown.style.display === "block") {
        dropdown.style.display = "none";
    } else {
        dropdown.style.display = "block";
    }
});

function setLoginCookie(user) {
    const cookieValue = JSON.stringify({
        email: user.email,
        user_name: user.user_name,
        user_type: user.user_type
    });

    // La cookie expira en 7 días
    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + 30);
    
    document.cookie = `fat_user=${encodeURIComponent(cookieValue)}; expires=${expirationDate.toUTCString()}; path=/`;
}

// Function to apply the "shake" effect to an element
function triggerShake(element) {
    element.classList.add('shake');
    // Remove the class after the animation completes (300ms in this case)
    setTimeout(function() {
        element.classList.remove('shake');
    }, 300);
}

// TAB CONTENTS AREA
var tabFunctions = {
    myteam: loadMyTeamTab,
    athletes: loadAthletesTab,
    results: loadResultsTab,
    standings: loadStandingsTab,
    moregames: loadMoreGamesTab
};

function setActiveTab(tabName) {
    var tabsLinks = document.querySelectorAll('.tabs__link');
    tabsLinks.forEach(function(link) {
        link.classList.remove('tabs__link--active');
        if (link.getAttribute('data-tab') === tabName) {
            link.classList.add('tabs__link--active');
        }
    });
}

function loadMyTeamTab() {
    // Get main container

    var container = document.getElementById("tabContent");
    setActiveTab('myteam');
    container.innerHTML = "";

    // -------------------------
    // Toggle container
    // -------------------------
    var toggleContainer = document.createElement("div");
    toggleContainer.classList.add("myteam__toggle");

    // Left toggle button (Main Team)
    var mainTeamBtn = document.createElement("button");
    mainTeamBtn.classList.add("myteam__toggle-btn-left", "active");
    mainTeamBtn.textContent = "Main Team";

    // Right toggle button (Bench)
    var benchBtn = document.createElement("button");
    benchBtn.classList.add("myteam__toggle-btn-right");
    benchBtn.textContent = "Bench";

    toggleContainer.appendChild(mainTeamBtn);
    toggleContainer.appendChild(benchBtn);
    container.appendChild(toggleContainer);

    // -------------------------
    // Main fieldset container
    // -------------------------
    var myTeamFieldset = document.createElement("fieldset");
    myTeamFieldset.classList.add("myteam");

    var legend = document.createElement("legend");
    legend.classList.add("myteam__legend");
    legend.textContent = "Main Team";
    myTeamFieldset.appendChild(legend);

    // Total row
    var totalContainer = document.createElement("div");
    totalContainer.classList.add("myteam__total");

    var totalLabel = document.createElement("span");
    totalLabel.classList.add("myteam__total-label");
    totalLabel.textContent = "Total:";

    var totalPrice = document.createElement("span");
    totalPrice.classList.add("myteam__total-price");
    totalPrice.textContent = "0";

    totalContainer.appendChild(totalLabel);
    totalContainer.appendChild(totalPrice);
    myTeamFieldset.appendChild(totalContainer);

    var selectorsContainer = document.createElement("div");
    selectorsContainer.classList.add("myteam__selectors");

    for (let i = 0; i < 16; i++) {
        let select = document.createElement("select");
        select.classList.add("myteam__select");
        select.addEventListener("change", () => handleSelectChange(myTeamFieldset));
        selectorsContainer.appendChild(select);
    }

    myTeamFieldset.appendChild(selectorsContainer);
    container.appendChild(myTeamFieldset);

    // -------------------------
    // Bench fieldset (hidden initially)
    // -------------------------
    var benchFieldset = document.createElement("fieldset");
    benchFieldset.classList.add("myteam");
    benchFieldset.style.display = "none";

    var benchLegend = document.createElement("legend");
    benchLegend.classList.add("myteam__legend");
    benchLegend.textContent = "Bench";
    benchFieldset.appendChild(benchLegend);

    var benchTotal = document.createElement("div");
    benchTotal.classList.add("myteam__total");

    var benchTotalLabel = document.createElement("span");
    benchTotalLabel.classList.add("myteam__total-label");
    benchTotalLabel.textContent = "Total:";

    var benchTotalPrice = document.createElement("span");
    benchTotalPrice.classList.add("myteam__total-price");
    benchTotalPrice.textContent = "0";

    benchTotal.appendChild(benchTotalLabel);
    benchTotal.appendChild(benchTotalPrice);

    benchFieldset.appendChild(benchTotal);

    var benchSelectorsContainer = document.createElement("div");
    benchSelectorsContainer.classList.add("myteam__selectors");

    for (let i = 0; i < 6; i++) {  
        let select = document.createElement("select");
        select.classList.add("myteam__select");
        select.addEventListener("change", () => handleSelectChange(benchFieldset));
        benchSelectorsContainer.appendChild(select);
    }

    benchFieldset.appendChild(benchSelectorsContainer);
    container.appendChild(benchFieldset);

    // -------------------------
    // Toggle behavior
    // -------------------------
    mainTeamBtn.addEventListener("click", function() {
        mainTeamBtn.classList.add("active");
        benchBtn.classList.remove("active");
        myTeamFieldset.style.display = "flex";
        benchFieldset.style.display = "none";
        updateTotal(myTeamFieldset);
    });

    benchBtn.addEventListener("click", function() {
        benchBtn.classList.add("active");
        mainTeamBtn.classList.remove("active");
        myTeamFieldset.style.display = "none";
        benchFieldset.style.display = "flex";
        updateTotal(benchFieldset);
    });

    // -------------------------
    // Populate selects
    // -------------------------
    populateMyTeam();

    updateTotal(myTeamFieldset);
    updateTotal(benchFieldset);

    // -------------------------
    // If logged in, load last team
    // -------------------------
    if (isLoggedIn()) {
        loadTeamFromCookie("fat_last_team", false);
    }

    // -------------------------
    // Floating action buttons
    // -------------------------
    var actionsContainer = document.createElement("div");
    actionsContainer.classList.add("myteam__actions");

    const actions = [
        { id: 'loadBtn', text: '📥', title: 'Load' },
        { id: 'saveBtn', text: '💾', title: 'Save' },
        { id: 'sendBtn', text: '✉️', title: 'Send' }
    ];

    actions.forEach(action => {
        let btn = document.createElement("button");
        btn.id = action.id;
        btn.classList.add("myteam__action-btn");
        btn.textContent = action.text;
        btn.title = action.title;
        actionsContainer.appendChild(btn);
    });

    document.body.appendChild(actionsContainer);
    attachActionButtonGuards();
}

function isLoggedIn() {
    return !!getLoginCookie();
}

function handleSelectChange(fieldset) {
    if (!checkLogin())
        return;

    updateTotal(fieldset);
    saveTeamToCookie("fat_last_team", false);
}

function attachActionButtonGuards() {
    const loadBtn = document.getElementById("loadBtn");
    const saveBtn = document.getElementById("saveBtn");
    const sendBtn = document.getElementById("sendBtn");

    // Load → login only
    loadBtn.addEventListener("click", function (e) {
        if (!checkLogin()) {
            e.preventDefault();
            return false;
        }
        loadTeamFromCookie("fat_saved_team", true);
    });
    
    // Save → login only
    saveBtn.addEventListener("click", function (e) {
        if (!checkLogin()) {
            e.preventDefault();
            return false;
        }
        saveTeamToCookie();
    });

    // Send → login + validation
    sendBtn.addEventListener("click", function (e) {
        if (!checkLogin()) {
            e.preventDefault();
            return false;
        }
        if (!validateTeam()) {
            e.preventDefault();
            return false;
        }
        sendTeamByEmail();
    });
}

function sendTeamByEmail() {
    // 🔹 Get user name from cookie
    const name = "fat_user=";
    const decodedCookie = decodeURIComponent(document.cookie);
    const cookies = decodedCookie.split(';');
    let fat_user = null;

    for (let c of cookies) {
        c = c.trim();
        if (c.indexOf(name) === 0) {
            let userData = JSON.parse(c.substring(name.length));
            fat_user = userData.user_name;
        }
    }

    if (!fat_user) {
        alert("No user info found in cookie (fat_user).");
        return;
    }

    // 🔹 Get team from cookie
    let teamCookie = null;
    const teamName = "fat_saved_team=";
    cookies.forEach(c => {
        c = c.trim();
        if (c.indexOf(teamName) === 0) teamCookie = c.substring(teamName.length);
    });

    if (!teamCookie) {
        alert("No team data found in cookie (fat_saved_team).");
        return;
    }

    let fat_last_team;
    try {
        fat_last_team = JSON.parse(teamCookie);
    } catch (e) {
        alert("Error parsing fat_saved_team JSON.");
        return;
    }

    // 🔹 Build CSV
    let csvContent = "My Team;\n";
    if (fat_last_team.team) {
        fat_last_team.team.forEach(row => {
            csvContent += `${row.price} | ${row.athlete} | ${row.event};\n`;
        });
    }

    csvContent += "\nBench;\n";
    if (fat_last_team.bench) {
        fat_last_team.bench.forEach(row => {
            csvContent += `${row.price} | ${row.athlete} | ${row.event};\n`;
        });
    }

    let safeUser = fat_user.replace(/\s+/g, "_");
    let fileName = `team_tokio_2025_${safeUser}.csv`;

    // 🔹 Download CSV
    let blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    let url = URL.createObjectURL(blob);
    let link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // 🔹 Copy to clipboard
    navigator.clipboard.writeText(csvContent)
        .then(() => console.log("CSV copied to clipboard."))
        .catch(() => console.warn("Could not copy CSV."));

    // 🔹 Detect iOS
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

    if (isIOS) {
        alert(`Hola ${fat_user},\n\nSe ha descargado el archivo CSV:\n${fileName}\n\n` +
              `Por favor, abre Gmail en tu iOS y adjunta este archivo manualmente desde la carpeta de descargas.`);
        return;
    }

    // 🔹 Open Gmail for Android / desktop
    let gmailWindow = window.open("", "_blank", "width=800,height=600");
    if (!gmailWindow) {
        alert("Could not open Gmail. Please disable popup blocker.");
        return;
    }

    let recipient = "joseeloy@gmail.com";
    let subject = `Equipo Tokio 2025 - ${fat_user}`;
    let body = `Hola Eloy,\n\nAdjunto remito mi equipo.\n\nSaludos,\n${fat_user}\n\n` +
               `⚠️ El archivo CSV se ha descargado automáticamente como:\n` +
               `   ${fileName}\n\n` +
               `📂 Lo encontrarás en la carpeta de descargas de tu dispositivo (PC, Android, o iOS).\n` +
               `   - Windows: C:\\Users\\<tu_usuario>\\Downloads\n` +
               `   - macOS: /Users/<tu_usuario>/Downloads\n` +
               `   - Android/iOS: Carpeta "Descargas" o en la app Archivos.\n\n` +
               `Por favor, adjunta ese archivo al correo.`;

    gmailWindow.location.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function openCenteredWindow(width = 800, height = 600) {
    let left = (window.screen.width - width) / 2;
    let top = (window.screen.height - height) / 2;

    let newWindow = window.open(
        "",
        "_blank",
        `width=${width},height=${height},left=${left},top=${top}`
    );

    if (!newWindow) {
        alert("Could not open Gmail. Please disable popup blocker.");
        return null;
    }

    newWindow.focus();
    return newWindow;
}

function openGmailWithTeam(gmailWindow, fat_user, fileName) {
    let recipient = "joseeloy@gmail.com";
    let subject = `Equipo Tokio 2025 - ${fat_user}`;
    let body = `Hola Eloy,\n\nAdjunto te envío el archivo con mi equipo.\n\nSaludos,\n${fat_user}\n\n` +
               `⚠️ El archivo CSV se ha descargado automáticamente con el nombre:\n` +
               `   ${fileName}\n\n` +
               `📂 Lo encontrarás en la carpeta de descargas de tu dispositivo (PC, Android o iOS):\n` +
               `   - Windows: C:\\Users\\<tu_usuario>\\Descargas\n` +
               `   - macOS: /Users/<tu_usuario>/Downloads\n` +
               `   - Android/iOS: Carpeta "Descargas" o en la app Archivos.\n\n` +
               `Por favor, adjunta ese archivo al correo.`;

    let gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    gmailWindow.location.href = gmailURL;
}

function checkLogin() {
    const user = getLoginCookie();
    if (!user) {
        alert("You must be logged in to perform this action.");
        return false;
    }
    return true;
}

// -------------------------
// Helpers
// -------------------------
function updateTotal(fieldset) {
    let total = 0;
    const selects = fieldset.querySelectorAll(".myteam__select");

    selects.forEach(select => {
        if (select.value) {
            let pricePart = select.options[select.selectedIndex].text.split("|")[0].trim();
            let price = parseInt(pricePart, 10) || 0;
            total += price;
        }
    });

    const priceElement = fieldset.querySelector(".myteam__total-price");
    if (priceElement) {
        priceElement.textContent = total;
    }
}

function populateMyTeam() {
    const selects = document.querySelectorAll(".myteam__select");

    if (!isLoggedIn()) {
        selects.forEach(select => {
            select.innerHTML = "";

            const loginOption = document.createElement("option");
            loginOption.value = "";
            loginOption.textContent = "Login required";
            select.appendChild(loginOption);
        });
        return;
    }

    const sortedAthletes = [...athletes].sort((a, b) => {
        if (b.price !== a.price) return b.price - a.price;
        if (a.event !== b.event) return a.event.localeCompare(b.event);
        return a.athlete.localeCompare(b.athlete);
    });

    selects.forEach(select => {
        select.innerHTML = "";

        // Primera opción vacía
        const emptyOption = document.createElement("option");
        emptyOption.value = "";
        emptyOption.textContent = "Select an athlete";
        select.appendChild(emptyOption);

        let currentPrice = null;
        let currentOptgroup = null;

        sortedAthletes.forEach(a => {
            if (a.price !== currentPrice) {
                currentPrice = a.price;
                currentOptgroup = document.createElement("optgroup");
                currentOptgroup.label = `💰 ${currentPrice}`;
                select.appendChild(currentOptgroup);
            }

            const option = document.createElement("option");
            option.value = a.athlete;
            option.textContent = `${a.price} | ${a.athlete} | ${a.event}`;
            currentOptgroup.appendChild(option);
        });
    });
}

function validateTeam() {
    const fieldsets = document.querySelectorAll("#tabContent fieldset.myteam");
    const mainTeamSelects = fieldsets[0].querySelectorAll(".myteam__select");
    const benchSelects = fieldsets[1].querySelectorAll(".myteam__select");

    let athletesSet = new Set();

    // ---------- MAIN TEAM ----------
    let mainTotal = 0;
    let mainEventsCount = {};

    for (let select of mainTeamSelects) {
        if (!select.value) {
            alert("All Main Team athletes must be filled.");
            return false;
        }

        const parts = select.options[select.selectedIndex].textContent.split("|").map(s => s.trim());
        const price = parseInt(parts[0], 10) || 0;
        const athlete = parts[1];
        const event = parts[2];

        mainTotal += price;

        // Máximum 2 athletes per event
        mainEventsCount[event] = (mainEventsCount[event] || 0) + 1;
        if (mainEventsCount[event] > 2) {
            alert(`No more than 2 athletes allowed for event "${event}" in Main Team.`);
            return false;
        }

        if (athletesSet.has(athlete)) {
            alert(`Athlete "${athlete}" is duplicated in Main Team / Bench.`);
            return false;
        }

        athletesSet.add(athlete);
    }

    if (mainTotal > 200) {
        alert("Main Team total price cannot exceed 200.");
        return false;
    }

    // ---------- BENCH ----------
    let benchTotal = 0;

    for (let select of benchSelects) {
        if (!select.value) {
            alert("All Bench athletes must be filled.");
            return false;
        }

        const parts = select.options[select.selectedIndex].textContent.split("|").map(s => s.trim());
        const price = parseInt(parts[0], 10) || 0;
        const athlete = parts[1];

        benchTotal += price;

        if (athletesSet.has(athlete)) {
            alert(`Athlete "${athlete}" is duplicated in Main Team / Bench.`);
            return false;
        }

        athletesSet.add(athlete);
    }

    if (benchTotal > 70) {
        alert("Bench total price cannot exceed 70.");
        return false;
    }

    return true;
}

function loadTeamFromCookie(cookieName = "fat_saved_team", showAlerts = true) {
    const name = cookieName + "=";
    const decodedCookie = decodeURIComponent(document.cookie);
    const cookies = decodedCookie.split(';');
    let teamCookie = null;

    for (let c of cookies) {
        c = c.trim();
        if (c.indexOf(name) === 0) {
            try {
                teamCookie = JSON.parse(c.substring(name.length));
            } catch (e) {
                alert("Error reading saved team.");
                return;
            }
        }
    }

    if (!teamCookie)
        return; 

    // Selects del fieldset My Team
    const fieldsets = document.querySelectorAll("#tabContent fieldset.myteam");
    if (fieldsets.length < 2)
        return;

    const mainTeamSelects = fieldsets[0].querySelectorAll(".myteam__select");
    const benchSelects = fieldsets[1].querySelectorAll(".myteam__select");

    function applyTeamData(selects, data) {
        selects.forEach((select, idx) => {
            const entry = data[idx];
            if (!entry || !entry.athlete) {
                select.value = "";
                return;
            }
            for (let opt of select.options) {
                const optParts = opt.textContent.split("|").map(s => s.trim().toLowerCase());
                const athleteName = entry.athlete.trim().toLowerCase();
                const eventName = entry.event.trim().toLowerCase();
                if (optParts[1] === athleteName && optParts[2] === eventName) {
                    select.value = opt.value;
                    break;
                }
            }
        });
    }

    applyTeamData(mainTeamSelects, teamCookie.mainTeam || []);
    applyTeamData(benchSelects, teamCookie.bench || []);

    fieldsets.forEach(fs => updateTotal(fs));
    if (showAlerts) {
        alert("Team loaded successfully!");
    }
}

function saveTeamToCookie(cookieName = "fat_saved_team", showAlert = true) {
    const fieldsets = document.querySelectorAll("#tabContent fieldset.myteam");
    if (fieldsets.length < 2)
        return;

    const mainTeamSelects = fieldsets[0].querySelectorAll(".myteam__select");
    const benchSelects = fieldsets[1].querySelectorAll(".myteam__select");

    function extractTeamData(selects) {
        let team = [];
        for (let select of selects) {
            const selectedOption = select.options[select.selectedIndex];
            if (!selectedOption || selectedOption.value === "") continue;
            const parts = selectedOption.textContent.split("|").map(s => s.trim());
            team.push({
                price: parseInt(parts[0], 10) || 0,
                athlete: parts[1],
                event: parts[2]
            });
        }
        return team;
    }

    const teamData = {
        mainTeam: extractTeamData(mainTeamSelects),
        bench: extractTeamData(benchSelects)
    };

    document.cookie = cookieName + "=" + encodeURIComponent(JSON.stringify(teamData)) + "; path=/; max-age=" + (60*60*24*7); // 7 días

    if (showAlert)
        alert("Team saved successfully in cookie!");
}

function loadAthletesTab() {
    var container = document.getElementById("tabContent");
    container.innerHTML = "";
    container.appendChild(createUnderConstructionSVG("Athletes"));
}

function loadResultsTab() {
    var container = document.getElementById("tabContent");
    container.innerHTML = "";
    container.appendChild(createUnderConstructionSVG("Results"));
}

function loadStandingsTab() {
    var container = document.getElementById("tabContent");
    container.innerHTML = "";
    container.appendChild(createUnderConstructionSVG("Standings"));
}

function loadMoreGamesTab() {
    var container = document.getElementById("tabContent");
    container.innerHTML = "";

    var competitionsContainer = document.createElement("div");
    competitionsContainer.classList.add("competitions");

    data.competition_groups.forEach(function(group) {
        var groupRow = document.createElement("div");
        groupRow.classList.add("competitions__group");

        var groupButton = document.createElement("button");
        groupButton.classList.add("competitions__group-button");
        groupButton.textContent = group.group_name;

        groupButton.addEventListener("click", function() {
            var headerCompetition = document.querySelector(".header__competition");
            if (headerCompetition) {
                headerCompetition.textContent = group.group_name;
            }  

            loadMyTeamTab();
        });

        groupRow.appendChild(groupButton);
        competitionsContainer.appendChild(groupRow);
    });

    container.appendChild(competitionsContainer);
}

function createUnderConstructionSVG(tabName) {
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 600 400");

    // Triángulo de obras (se usa el amarillo #ffff00 en relleno)
    var triangle = document.createElementNS(svgNS, "polygon");
    triangle.setAttribute("points", "300,50 500,350 100,350");
    triangle.setAttribute("fill", "#ffff00");
    triangle.setAttribute("stroke", "#ffff00");
    triangle.setAttribute("stroke-width", "4");
    svg.appendChild(triangle);

    // Trabajador: cabezita (círculo)
    var head = document.createElementNS(svgNS, "circle");
    head.setAttribute("cx", "300");
    head.setAttribute("cy", "200");
    head.setAttribute("r", "20");
    head.setAttribute("fill", "#000");
    svg.appendChild(head);

    // Cuerpo (línea)
    var body = document.createElementNS(svgNS, "line");
    body.setAttribute("x1", "300");
    body.setAttribute("y1", "220");
    body.setAttribute("x2", "300");
    body.setAttribute("y2", "280");
    body.setAttribute("stroke", "#000");
    body.setAttribute("stroke-width", "4");
    svg.appendChild(body);

    // Brazo izquierdo
    var leftArm = document.createElementNS(svgNS, "line");
    leftArm.setAttribute("x1", "300");
    leftArm.setAttribute("y1", "240");
    leftArm.setAttribute("x2", "270");
    leftArm.setAttribute("y2", "260");
    leftArm.setAttribute("stroke", "#000");
    leftArm.setAttribute("stroke-width", "4");
    svg.appendChild(leftArm);

    // Brazo derecho (sostiene la pala)
    var rightArm = document.createElementNS(svgNS, "line");
    rightArm.setAttribute("x1", "300");
    rightArm.setAttribute("y1", "240");
    rightArm.setAttribute("x2", "330");
    rightArm.setAttribute("y2", "260");
    rightArm.setAttribute("stroke", "#000");
    rightArm.setAttribute("stroke-width", "4");
    svg.appendChild(rightArm);

    // Pierna izquierda
    var leftLeg = document.createElementNS(svgNS, "line");
    leftLeg.setAttribute("x1", "300");
    leftLeg.setAttribute("y1", "280");
    leftLeg.setAttribute("x2", "280");
    leftLeg.setAttribute("y2", "320");
    leftLeg.setAttribute("stroke", "#000");
    leftLeg.setAttribute("stroke-width", "4");
    svg.appendChild(leftLeg);

    // Pierna derecha
    var rightLeg = document.createElementNS(svgNS, "line");
    rightLeg.setAttribute("x1", "300");
    rightLeg.setAttribute("y1", "280");
    rightLeg.setAttribute("x2", "320");
    rightLeg.setAttribute("y2", "320");
    rightLeg.setAttribute("stroke", "#000");
    rightLeg.setAttribute("stroke-width", "4");
    svg.appendChild(rightLeg);

    // Pala: mango (línea) y pala (polígono)
    var shovelHandle = document.createElementNS(svgNS, "line");
    shovelHandle.setAttribute("x1", "330");
    shovelHandle.setAttribute("y1", "260");
    shovelHandle.setAttribute("x2", "370");
    shovelHandle.setAttribute("y2", "260");
    shovelHandle.setAttribute("stroke", "#654321");
    shovelHandle.setAttribute("stroke-width", "4");
    svg.appendChild(shovelHandle);

    var shovelBlade = document.createElementNS(svgNS, "polygon");
    shovelBlade.setAttribute("points", "370,250 390,265 370,280");
    shovelBlade.setAttribute("fill", "#654321");
    svg.appendChild(shovelBlade);

    // Texto que indica la construcción
    var textElem = document.createElementNS(svgNS, "text");
    textElem.setAttribute("x", "50%");
    textElem.setAttribute("y", "390");
    textElem.setAttribute("dominant-baseline", "middle");
    textElem.setAttribute("text-anchor", "middle");
    textElem.setAttribute("font-size", "24");
    textElem.setAttribute("fill", "#333");
    textElem.textContent = tabName + " content load is under construction";
    svg.appendChild(textElem);

    return svg;
}